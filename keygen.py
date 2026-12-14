#!/usr/bin/env python3
"""Keygen for crackme serial check: len(key)==16 and sum(key)%256==0x42.

Strategy: pick 16 random printable bytes, then fix one byte by the delta
needed to hit the target residue. If no single-byte fix lands in the
printable range, reroll (expected ~1-3 tries).
"""

import argparse
import random

KEY_LEN = 16
TARGET = 0x42
PRINTABLE = [c for c in range(0x20, 0x7F)]  # space..tilde


def check(key: bytes) -> bool:
    return len(key) == KEY_LEN and sum(key) % 256 == TARGET


def keygen(rng: random.Random) -> bytes:
    while True:
        key = [rng.choice(PRINTABLE) for _ in range(KEY_LEN)]
        diff = (TARGET - sum(key)) % 256
        if diff == 0:
            return bytes(key)
        for i in range(KEY_LEN):
            c = (key[i] + diff) % 256
            if 0x20 <= c <= 0x7E:
                key[i] = c
                return bytes(key)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("-n", "--count", type=int, default=5)
    ap.add_argument("-s", "--seed", type=int, default=None)
    ap.add_argument("--check", metavar="KEY", help="check an ASCII serial (exit 0: pass, 1: fail)")
    args = ap.parse_args()

    if args.check is not None:
        ok = args.check.isascii() and check(args.check.encode("ascii"))
        print(f"{'PASS' if ok else 'FAIL'}: {args.check!a}")
        return 0 if ok else 1

    rng = random.Random(args.seed)
    for _ in range(args.count):
        k = keygen(rng)
        assert check(k)
        print(k.decode("ascii"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
