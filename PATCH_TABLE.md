# Crackme cmp/jnz patch-point table

The binary was not supplied. `OFFSET_*` denotes an unknown file offset, and
the opcode patterns below are x86/x64 examples, not bytes observed in a
sample. Use a disassembly to confirm that `jnz` targets rejection and that
fall-through reaches the success path before applying either branch row.
The keygen needs no binary patch.

| File offset | Original | Replacement | Effect |
| --- | --- | --- | --- |
| `OFFSET_CMP` | `cmp <sum & 0xff>, 0x42` (encoding unknown) | unchanged | Sets ZF when the checksum matches. |
| `OFFSET_JNZ` (short branch) | `75 <rel8>` (`jnz reject`) | `90 90` | Falls through even when the checksum is wrong. |
| `OFFSET_JNZ` (near branch) | `0F 85 <rel32>` (`jnz reject`) | `90 90 90 90 90 90` | Same effect for a six-byte branch. |
| `OFFSET_LEN_JNZ` (if separate) | `jnz reject` after `cmp <length>, 0x10` | NOPs matching its measured width | Only needed if bypassing the 16-byte length check too. |

Choose **one** checksum-branch row based on the actual instruction length.
NOPing the checksum branch alone does not bypass a separate length check.
The serials from `keygen.py` satisfy both checks without patching.

Verification once a sample is available: save the original bytes and hash,
copy `SAMPLE` to `SAMPLE.work`, and patch only the copy after checking the
bytes at `OFFSET_JNZ`. Compare the same invalid 16-byte serial before and
after patching; a valid key should pass in both cases. Roll back by restoring
the recorded original bytes from `SAMPLE` into `SAMPLE.work` and checking
that its hash matches. Binary patch/rollback: NOT RUN (no sample supplied).
