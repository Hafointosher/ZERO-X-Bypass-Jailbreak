// Frida hook: force a JNI CheckLicense() returning jint to return 1.
//
// Two binding paths are covered because JNI natives come in two shapes:
//   1. static binding   -- exported symbol  Java_<pkg>_<class>_CheckLicense
//   2. dynamic binding  -- no export; address handed out via RegisterNatives
//                          inside JNI_OnLoad (survives -fvisibility=hidden)
//
// Fill the UNKNOWN slots from recon (jadx for the class sig, `file`/exports
// for the module). If EXPORT_NAME stays UNKNOWN, exports are scanned with
// EXPORT_REGEX. If neither path resolves, the RegisterNatives watcher stays
// armed and catches the address the moment the target registers it.
//
// Run:  frida -U -f <pkg> -l hook_check_license.js --no-pause
//       frida -U -n <pkg> -l hook_check_license.js        (attach)
'use strict';

// --- configure: UNKNOWN slots -------------------------------------------------
var MODULE_NAME      = 'UNKNOWN';   // e.g. 'liblicense.so' -- so holding CheckLicense
var EXPORT_NAME      = 'UNKNOWN';   // e.g. 'Java_com_example_app_License_CheckLicense'
var EXPORT_REGEX     = /^Java_.*CheckLicense/i;  // scan fallback when EXPORT_NAME unknown
var JAVA_CLASS       = 'UNKNOWN';   // e.g. 'com.example.app.License' -- optional Java fallback
var JAVA_METHOD      = 'CheckLicense';
var FORCED_RET       = 1;           // jint forced on every onLeave
// ------------------------------------------------------------------------------

var T0 = Date.now();
function el() { return ((Date.now() - T0) / 1000).toFixed(2) + 's'; }
function log(tag, msg) { console.log('[' + el() + '][' + tag + '] ' + msg); }

var hooked = {};   // addr.toString() -> true, so each fnPtr is attached once

function attachCheckLicense(addr, where) {
    var key = addr.toString();
    if (hooked[key]) return;
    hooked[key] = true;
    try {
        Interceptor.attach(addr, {
            onLeave: function (retval) {
                var orig = retval.toInt32();
                retval.replace(FORCED_RET);
                log('HIT', where + ' CheckLicense() orig=' + orig +
                    ' forced=' + FORCED_RET + ' @' + this.returnAddress);
            }
        });
        log('HOOK', where + ' @' + addr);
        send('HOOKED');
    } catch (e) {
        log('FAIL', 'attach @' + addr + ': ' + e);
    }
}

// Path 1: static binding -- exported Java_* symbol -----------------------------
function hookStaticExport() {
    if (EXPORT_NAME !== 'UNKNOWN') {
        var p = Module.findExportByName(MODULE_NAME === 'UNKNOWN' ? null : MODULE_NAME,
                                        EXPORT_NAME);
        if (p) { attachCheckLicense(p, 'export ' + EXPORT_NAME); return true; }
    }
    var mods = (MODULE_NAME === 'UNKNOWN')
        ? Process.enumerateModules()
        : [Process.findModuleByName(MODULE_NAME)].filter(Boolean);
    var found = false;
    mods.forEach(function (m) {
        try {
            m.enumerateExports().forEach(function (ex) {
                if (ex.type === 'function' && EXPORT_REGEX.test(ex.name)) {
                    attachCheckLicense(ex.address, 'export ' + ex.name);
                    found = true;
                }
            });
        } catch (e) { /* module went away between enumerate calls */ }
    });
    return found;
}

// Path 2: dynamic binding -- watch RegisterNatives for the fnPtr ---------------
// Signature: jint RegisterNatives(JNIEnv*, jclass, const JNINativeMethod*, jint)
// JNINativeMethod = { const char* name; const char* signature; void* fnPtr; }
var regArmed = false;
function hookRegisterNatives() {
    if (regArmed) return true;
    var targets = [];
    Process.enumerateModules().forEach(function (m) {
        if (!/art|jni|nativehelper/i.test(m.name)) return;
        try {
            m.enumerateExports().forEach(function (ex) {
                if (ex.type === 'function' && /RegisterNatives/.test(ex.name))
                    targets.push({ name: ex.name, address: ex.address });
            });
        } catch (e) { }
    });
    if (!targets.length) { log('WARN', 'no RegisterNatives export found yet'); return false; }
    targets.forEach(function (t) {
        Interceptor.attach(t.address, {
            onEnter: function (args) {
                try {
                    var n    = args[3].toInt32();           // nMethods
                    var meth = args[2];                     // JNINativeMethod[]
                    var sz   = Process.pointerSize;
                    for (var i = 0; i < n; i++) {
                        var name = meth.add(i * 3 * sz).readPointer().readCString();
                        var sig  = meth.add(i * 3 * sz + sz).readPointer().readCString();
                        var fn   = meth.add(i * 3 * sz + 2 * sz).readPointer();
                        if (name && name.indexOf(JAVA_METHOD) !== -1) {
                            log('REG', 'RegisterNatives: ' + name + ' ' + sig + ' -> ' + fn);
                            if (/\)I$/.test(sig))       // returns jint: hook it
                                attachCheckLicense(fn, 'dynamic ' + name + sig);
                            else
                                log('WARN', name + ' sig ' + sig + ' not ()I -- skipped');
                        }
                    }
                } catch (e) { log('FAIL', 'RegisterNatives onEnter: ' + e); }
            }
        });
        log('ARM', 'watching ' + t.name);
    });
    regArmed = true;
    return true;
}

// Optional Path 3: Java-layer fallback (when the native stays elusive) ---------
function hookJavaFallback() {
    if (JAVA_CLASS === 'UNKNOWN') return;
    Java.perform(function () {
        try {
            var c = Java.use(JAVA_CLASS);
            c[JAVA_METHOD].overload().implementation = function () {
                var r = this[JAVA_METHOD]();
                log('HIT', 'java ' + JAVA_CLASS + '.' + JAVA_METHOD +
                    '() orig=' + r + ' forced=' + FORCED_RET);
                return FORCED_RET;
            };
            log('HOOK', 'java fallback ' + JAVA_CLASS + '.' + JAVA_METHOD);
        } catch (e) { log('WARN', 'java fallback failed: ' + e); }
    });
}

// Modules load late under spawn -- poll until the module/symbol lands ----------
var tries = 0;
var timer = setInterval(function () {
    tries++;
    var staticHit = hookStaticExport();
    if (tries === 1 || tries % 50 === 0) hookRegisterNatives();
    if (staticHit) clearInterval(timer);   // got the export; RegisterNatives watch may stay
    if (tries > 2000) { clearInterval(timer); log('WARN', 'gave up polling for export'); }
}, 20);

if (Java.available) hookJavaFallback();

log('BOOT', 'armed -- MODULE_NAME=' + MODULE_NAME + ' EXPORT_NAME=' + EXPORT_NAME);
setInterval(function () { log('alive', ''); }, 10000);
