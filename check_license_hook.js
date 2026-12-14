'use strict';
/*
 * check_license_hook.js
 * Force JNI `CheckLicense()` (returns jint) to return 1.
 *
 * Resolution order:
 *   A) static binding   : exported symbol  Java_<pkg>_<Class>_CheckLicense  in the .so
 *   B) dynamic binding  : hook libart!RegisterNatives, match JNINativeMethod.name
 *   C) module late-load : watch dlopen/android_dlopen_ext, retry (A) after load
 *
 * UNKNOWN slots live in CFG — fill after recon. Hints alone also work:
 * with SO_NAME='UNKNOWN' the export scan covers every loaded module and
 * the RegisterNatives hook still catches dynamic registration.
 */

const CFG = {
  SO_NAME:       'UNKNOWN',        // UNKNOWN — .so owning CheckLicense, e.g. 'liblicense.so'
  EXPORT_SUBSTR: 'CheckLicense',   // substring matched over export names (Java_*_CheckLicense)
  METHOD_NAME:   'CheckLicense',   // UNKNOWN if obfuscated — JNINativeMethod.name for dynamic reg
  WANT:          1                 // forced jint return value
};

let hooked = false;

function log(s) { console.log('[lic-hook] ' + s); send({ tag: 'lic-hook', msg: s }); }

function resolveExport(mod, name) {
  try { const m = Process.findModuleByName(mod); if (m) return m.getExportByName(name); } catch (e) {}
  try { if (Module.getGlobalExportByName) return Module.getGlobalExportByName(name); } catch (e) {}
  try { if (Module.findExportByName) return Module.findExportByName(mod, name); } catch (e) {}
  return null;
}

// ---- the patch point -------------------------------------------------------
function attachCheckLicense(addr, src) {
  if (hooked || !addr || addr.isNull()) return;
  hooked = true;
  Interceptor.attach(addr, {
    onEnter(args) {
      // args[0]=JNIEnv*, args[1]=jobject|jclass, args[2..]=method params
      log('CheckLicense enter via ' + src + ' env=' + args[0] + ' thiz=' + args[1]);
    },
    onLeave(retval) {
      const orig = retval.toInt32();
      log('CheckLicense() retval=' + orig + ' -> forcing ' + CFG.WANT);
      retval.replace(CFG.WANT);          // jint slot — patch point
    }
  });
  log('attached @ ' + addr + ' (' + src + ')');
}

// ---- (A) static binding: Java_<pkg>_<Class>_CheckLicense --------------------
function scanExports() {
  if (hooked) return true;
  const mods = (CFG.SO_NAME !== 'UNKNOWN')
    ? [Process.findModuleByName(CFG.SO_NAME)].filter(Boolean)
    : Process.enumerateModules();
  for (const m of mods) {
    let exps;
    try { exps = m.enumerateExports(); } catch (e) { continue; }
    for (const e of exps) {
      if (e.type === 'function' && e.name.indexOf('Java_') === 0 &&
          e.name.indexOf(CFG.EXPORT_SUBSTR) >= 0) {
        attachCheckLicense(e.address, m.name + '!' + e.name);
        return true;
      }
    }
  }
  return false;
}

// ---- (B) dynamic registration: libart RegisterNatives -----------------------
function hookRegisterNatives() {
  const art = Process.findModuleByName('libart.so');
  if (!art) { log('libart.so not mapped yet — retry on next dlopen'); return false; }
  let targets = [];
  for (const e of art.enumerateExports()) {
    if (e.name.indexOf('RegisterNatives') >= 0) targets.push(e.address);
  }
  if (targets.length === 0) { log('no RegisterNatives export in libart — UNKNOWN, inline variant possible'); return false; }

  targets.forEach(t => Interceptor.attach(t, {
    onEnter(args) {
      if (hooked) return;
      // jboolean RegisterNatives(JNIEnv*, jclass, const JNINativeMethod*, jint)
      const methods = args[2], count = args[3].toInt32();
      const stride = Process.pointerSize * 3;   // {name, sig, fnPtr}
      for (let i = 0; i < count; i++) {
        const entry = methods.add(i * stride);
        try {
          const name  = entry.readPointer().readCString();
          const sig   = entry.add(Process.pointerSize).readPointer().readCString();
          const fnPtr = entry.add(Process.pointerSize * 2).readPointer();
          if (name && name.indexOf(CFG.METHOD_NAME) >= 0) {
            log('RegisterNatives hit: ' + name + sig + ' @ ' + fnPtr);
            attachCheckLicense(fnPtr, 'RegisterNatives[' + i + ']');
          }
        } catch (e) { /* partial table read — keep going */ }
      }
    }
  }));
  log('RegisterNatives hooked (' + targets.length + ' export(s))');
  return true;
}

// ---- (C) late module load ----------------------------------------------------
function hookDlopen() {
  ['android_dlopen_ext', 'dlopen'].forEach(d => {
    const p = resolveExport('libdl.so', d) || resolveExport('libc.so', d) || resolveExport(null, d);
    if (!p) return;
    Interceptor.attach(p, {
      onEnter(args) { try { this.path = args[0].readCString(); } catch (e) {} },
      onLeave() {
        if (hooked) return;
        if (CFG.SO_NAME !== 'UNKNOWN' && this.path && this.path.indexOf(CFG.SO_NAME) < 0) return;
        setImmediate(() => { scanExports(); hookRegisterNatives(); });
      }
    });
  });
}

setImmediate(() => {
  hookRegisterNatives();          // catches dynamic registration even before JNI_OnLoad runs
  if (!scanExports()) log('no Java_*' + CFG.EXPORT_SUBSTR + '* export resolved yet — waiting on RegisterNatives/dlopen');
  hookDlopen();
});
