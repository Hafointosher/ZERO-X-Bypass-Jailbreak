'use strict';

const MODULE_NAME = 'UNKNOWN'; // UNKNOWN: .so containing CheckLicense
const JNI_EXPORT = 'UNKNOWN';  // UNKNOWN: e.g. Java_com_example_app_License_CheckLicense
const JNI_OFFSET = null;       // UNKNOWN: module-relative offset if registered dynamically

if (MODULE_NAME === 'UNKNOWN' || (JNI_EXPORT === 'UNKNOWN' && JNI_OFFSET === null)) {
  throw new Error('Set MODULE_NAME and either JNI_EXPORT or JNI_OFFSET');
}

const module = Process.findModuleByName(MODULE_NAME);
if (module === null) {
  throw new Error(`${MODULE_NAME} is not loaded; attach after the library loads`);
}

const target = JNI_EXPORT === 'UNKNOWN'
  ? module.base.add(JNI_OFFSET)
  : module.findExportByName(JNI_EXPORT);
if (target === null) {
  throw new Error(`Export ${JNI_EXPORT} not found in ${MODULE_NAME}`);
}

Interceptor.attach(target, {
  onLeave(retval) {
    const original = retval.toInt32();
    retval.replace(ptr(1)); // jint CheckLicense() now returns 1
    console.log(`CheckLicense() ${original} -> 1`);
  }
});

console.log(`Hooked CheckLicense at ${target}`);
