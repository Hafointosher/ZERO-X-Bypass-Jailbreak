# Serial check: cmp/jnz patch table

Assume the x86 `cmp` tests the low byte of the sum against `0x42` and the
following `jnz` reads its flags. The branch reflects checksum equality only;
the specified rule also requires exactly 16 input bytes.

No patch is needed if the binary implements the stated rule. The table shows
one repair case: `EAX` still holds the full sum and a full-width comparison
incorrectly rejects valid sums above 255. The instruction encodings are x86
reference examples, not bytes observed in the crackme.

| File offset | Before (if present) | After | Effect |
| --- | --- | --- | --- |
| `OFFSET_CMP` | `83 F8 42` (`cmp eax, 0x42`) | `80 F8 42` (`cmp al, 0x42`) | Compares the sum modulo 256; both encodings are three bytes. No edit if `EAX` was already masked. |
| `OFFSET_JNZ` | `jnz reject` | Unchanged, including its displacement | A mismatch takes the branch; a match falls through. |
| `OFFSET_LEN` | Length comparison with `0x10` | Unchanged | A matching checksum does not excuse a wrong length. |

This repair assumes `jnz` consumes the comparison's zero flag and no later
instruction depends on its other flags. Without a binary the offsets and
branch destination are unknown. Binary patch and rollback: NOT RUN.

## Verification

| Input length | Sum modulo 256 | Zero flag after checksum `cmp` | `jnz` | Result under the rule |
| --- | --- | --- | --- | --- |
| 16 bytes | `0x42` | 1 | Falls through | Valid |
| 16 bytes | Not `0x42` | 0 | Taken | Invalid |
| Any other length | Any | Depends on sum if reached | May not be reached | Invalid |

From the project root:

```text
python keygen.py --seed 42 -n 1
python keygen.py --check AAAAAAAAAAAAAAZZ
python keygen.py --check AAAAAAAAAAAAAAZY
python keygen.py --check B
```

The first check passes: fourteen `A` bytes and two `Z` bytes sum to `0x442`.
Changing the final `Z` to `Y` gives `0x441` and fails only the checksum. `B`
sums to `0x42` but fails only the length check. Use `python verify_serial.py HEX`
for arbitrary raw bytes. Both checkers return `0` for valid and `1` for invalid.
