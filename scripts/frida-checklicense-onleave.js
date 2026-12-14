'use strict';

const MODULE_NAME = 'UNKNOWN'; // UNKNOWN: .so containing CheckLicense
const JNI_EXPORT = 'UNKNOWN'; // UNKNOWN: Java_<package>_<Class>_CheckLicense
const JNI_RVA = null; // UNKNOWN: module-relative offset if registered via RegisterNatives

if (MODULE_NAME === 'UNKNOWN' || (JNI_EXPORT === 'UNKNOWN' && JNI_RVA === null)) {
  throw new Error('Set MODULE_NAME and either JNI_EXPORT or JNI_RVA');
}

const lib = Process.findModuleByName(MODULE_NAME);
if (lib === null) {
  throw new Error(`${MODULE_NAME} is not loaded; attach after the library loads`);
}

let target = null;
if (JNI_EXPORT !== 'UNKNOWN') {
  if (typeof lib.findExportByName === 'function') {
    target = lib.findExportByName(JNI_EXPORT);
  } else if (typeof lib.getExportByName === 'function') {
    try {
      target = lib.getExportByName(JNI_EXPORT);
    } catch (_) {
      // A dynamically registered JNI method may have no export.
    }
  } else if (typeof Module.findExportByName === 'function') {
    target = Module.findExportByName(MODULE_NAME, JNI_EXPORT);
  }
}
if (target === null && JNI_RVA !== null) {
  target = lib.base.add(JNI_RVA);
}
if (target === null) {
  throw new Error(`CheckLicense not found in ${MODULE_NAME}; set its JNI_RVA if it has no export`);
}

Interceptor.attach(target, {
  onLeave(retval) {
    const original = retval.toInt32();
    retval.replace(1); // jint: callers receive 1, regardless of the native result.
    console.log(`CheckLicense() ${original} -> 1`);
  }
});

console.log(`CheckLicense hooked at ${target}`);
