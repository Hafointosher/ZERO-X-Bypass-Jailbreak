/*
 * hook_checklicense.js — force native CheckLicense() (jint) to return 1
 *
 * UNKNOWN slots (fill from recon, or leave and let the resolver chain fire):
 *   MODULE_NAME  target .so          e.g. 'libverify.so'
 *   EXPORT_NAME  JNI export symbol   e.g. 'Java_com_x_License_CheckLicense'
 *   JAVA_METHOD  native method name  e.g. 'CheckLicense'
 *   PACKAGE      spawn target        e.g. 'com.x.app'
 *
 * Run:  frida -U -f PACKAGE -l hook_checklicense.js
 *       frida -U -n PACKAGE -l hook_checklicense.js   (attach mode)
 *
 * Discovery if UNKNOWN:
 *   nm -D lib.so | grep -i license
 *   jadx: find `native int CheckLicense` declaration -> class + signature
 */
'use strict';

const MODULE_NAME = 'UNKNOWN_MODULE';   // UNKNOWN: ls /data/app/<pkg>*/lib/arm64
const EXPORT_NAME = 'UNKNOWN_EXPORT';   // UNKNOWN: nm -D / readelf -sW | grep -i license
const JAVA_METHOD = 'CheckLicense';     // UNKNOWN: from jadx `native int X()` decl
const FORCE_RET   = 1;

function attachRetvalPatch(fnPtr, tag) {
  Interceptor.attach(fnPtr, {
    onLeave(retval) {
      const orig = retval.toInt32();
      retval.replace(FORCE_RET);
      console.log(`[${tag}] CheckLicense() ${orig} -> ${FORCE_RET}  @ ${fnPtr}`);
    },
  });
  console.log(`[${tag}] hooked ${fnPtr}`);
}

/* Stage 3: dynamically registered natives (no Java_* export).
 * JNIEnv->RegisterNatives is JNINativeInterface slot 215. */
function hookRegisterNatives(mod) {
  const onLoad = mod.findExportByName('JNI_OnLoad');
  if (!onLoad) {
    console.log('[-] no JNI_OnLoad in ' + mod.name + ' — set EXPORT_NAME or check Java side');
    return;
  }
  let armed = false;
  Interceptor.attach(onLoad, {
    onLeave() {
      if (armed) return;
      armed = true;
      const env = Java.vm.getEnv();
      const vtable = env.handle.readPointer();
      const regNatives = vtable.add(215 * Process.pointerSize).readPointer();
      console.log('[*] JNIEnv->RegisterNatives @ ' + regNatives);
      Interceptor.attach(regNatives, {
        onEnter(args) {
          const methods = ptr(args[2]);
          const n = args[3].toInt32();
          for (let i = 0; i < n; i++) {
            const m = methods.add(i * Process.pointerSize * 3);
            const name = m.readPointer().readCString();
            const sig  = m.add(Process.pointerSize).readPointer().readCString();
            const fn   = m.add(Process.pointerSize * 2).readPointer();
            if (name === JAVA_METHOD) {
              console.log(`[RegisterNatives] ${name} ${sig} @ ${fn} (${mod.name})`);
              attachRetvalPatch(fn, `native:${name}`);
            }
          }
        },
      });
    },
  });
  console.log('[*] armed on JNI_OnLoad @ ' + onLoad + ' — relaunch trigger if already loaded');
}

function resolveAndAttach() {
  // Stage 1: exact export
  if (!EXPORT_NAME.startsWith('UNKNOWN') && !MODULE_NAME.startsWith('UNKNOWN')) {
    const p = Module.findExportByName(MODULE_NAME, EXPORT_NAME);
    if (p) return attachRetvalPatch(p, `export:${MODULE_NAME}!${EXPORT_NAME}`);
  }

  // Stage 2: fuzzy export scan over the module (or all modules if MODULE_NAME unknown)
  const mods = MODULE_NAME.startsWith('UNKNOWN')
    ? Process.enumerateModules()
    : [Process.getModuleByName(MODULE_NAME)];
  let hit = false;
  for (const m of mods) {
    for (const e of Module.enumerateExports(m.name)) {
      if (/CheckLicense/i.test(e.name)) {
        attachRetvalPatch(e.address, `export:${m.name}!${e.name}`);
        hit = true;
      }
    }
  }
  if (hit) return;

  // Stage 3: dynamic registration via JNIEnv->RegisterNatives
  const mod = MODULE_NAME.startsWith('UNKNOWN') ? null : Process.findModuleByName(MODULE_NAME);
  if (mod) return hookRegisterNatives(mod);
  console.log('[-] all stages missed — set MODULE_NAME/EXPORT_NAME, or hook at Java layer:');
  console.log('    Java.use("UNKNOWN_CLASS").CheckLicense.implementation = () => 1');
}

Java.perform(resolveAndAttach);
