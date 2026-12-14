# launcher.py — bundled mitmdump entry wrapper.
#
# Why a wrapper: `-m mitmproxy.tools.main` exits silently under the
# embeddable distro (arg-splitting/entry-point quirk in this env). Calling
# the entry function directly is deterministic and matches what
# Scripts\mitmdump.exe does internally.
import sys

def main() -> int:
    from mitmproxy.tools.main import mitmdump
    mitmdump()
    return 0

if __name__ == "__main__":
    sys.exit(main())
