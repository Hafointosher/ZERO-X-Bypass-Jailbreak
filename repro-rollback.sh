#!/usr/bin/env bash
set -euo pipefail

dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
target="$dir/repro.py"
saved="$dir/repro.py.rollback"
expected="3ae4a020edc25c45f06559dabbb5e593f7c1bdae879b7958d1ec5cff9be9d2f2"

if [[ "${1:-rollback}" == "restore" ]]; then
    [[ -e "$saved" && ! -e "$target" ]] || {
        echo "restore refused: saved copy missing or target already exists" >&2
        exit 1
    }
    mv -- "$saved" "$target"
    echo "restored $target"
    exit 0
fi

[[ "${1:-rollback}" == "rollback" ]] || {
    echo "usage: $0 [rollback|restore]" >&2
    exit 2
}
[[ -f "$target" && ! -e "$saved" ]] || {
    echo "rollback refused: target missing or saved copy already exists" >&2
    exit 1
}
actual="$(sha256sum -- "$target")"
actual="${actual%% *}"
[[ "$actual" == "$expected" ]] || {
    echo "rollback refused: repro.py has changed ($actual)" >&2
    exit 1
}
mv -- "$target" "$saved"
echo "removed new file $target (preserved as $saved)"
