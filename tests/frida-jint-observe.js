'use strict';

// App package: UNKNOWN; native library: UNKNOWN; JNI binding: UNKNOWN.
// This fixture runs without resolving any app symbols.
const fixture = new CModule(`
  int echo_jint(int value) {
    volatile int slot = value;
    return slot;
  }
`);

const echo = new NativeFunction(fixture.echo_jint, 'int', ['int']);
const listener = Interceptor.attach(fixture.echo_jint, {
  onLeave(retval) {
    console.log('onLeave: jint=' + retval.toInt32());
  }
});

try {
  Interceptor.flush();
  echo(0);
  echo(1);
} finally {
  listener.detach();
}
