#!/usr/bin/env python3
"""Generate 16-byte alphanumeric serials with sum(bytes) % 256 == 0x42."""

import argparse
import secrets


KEY_LENGTH = 16
TARGET_SUM = 0x42
ALPHABET = b"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"


def valid(serial: bytes) -> bool:
    return len(serial) == KEY_LENGTH and sum(serial) % 256 == TARGET_SUM


def generate_serial() -> str:
    while True:
        prefix = bytes(secrets.choice(ALPHABET) for _ in range(KEY_LENGTH - 1))
        last = (TARGET_SUM - sum(prefix)) % 256
        if last in ALPHABET:
            return (prefix + bytes([last])).decode("ascii")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("-n", "--count", type=int, default=1)
    parser.add_argument("--check", metavar="SERIAL", help="validate a serial")
    args = parser.parse_args()

    if args.check is not None:
        candidate = args.check.encode("ascii") if args.check.isascii() else b""
        passed = valid(candidate)
        print("PASS" if passed else "FAIL")
        return 0 if passed else 1

    if args.count < 1:
        parser.error("--count must be positive")
    for _ in range(args.count):
        print(generate_serial())
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
