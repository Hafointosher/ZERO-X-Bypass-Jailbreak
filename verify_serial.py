"""Check one candidate serial, supplied as hex pairs representing raw bytes."""

import argparse


def is_valid(key: bytes) -> bool:
    return len(key) == 16 and sum(key) % 256 == 0x42


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("key", type=bytes.fromhex, metavar="HEX", help="candidate bytes in hex")
    valid = is_valid(parser.parse_args().key)
    print("valid" if valid else "invalid")
    return 0 if valid else 1


if __name__ == "__main__":
    raise SystemExit(main())
