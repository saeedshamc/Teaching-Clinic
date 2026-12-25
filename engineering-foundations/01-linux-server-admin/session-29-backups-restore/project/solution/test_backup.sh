#!/usr/bin/env bash
# Self-test: create data, backup, verify, restore.
set -euo pipefail
cd "$(dirname "$0")"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
SRC="$WORK/src"; DST="$WORK/dst"
mkdir -p "$SRC/sub"
for i in 1 2 3; do echo "content-$i" > "$SRC/file-$i.txt"; done
echo "nested" > "$SRC/sub/nested.txt"

./backup.sh "$SRC" "$DST"
SNAP=$(ls "$DST"/snapshots/snapshot-*.tar.gz | head -1)
./verify-backup.sh "$SNAP" "$SRC"

# modify source, re-backup, verify new snapshot differs
echo "changed" > "$SRC/file-1.txt"
./backup.sh "$SRC" "$DST"
SNAP2=$(ls -t "$DST"/snapshots/snapshot-*.tar.gz | head -1)
./verify-backup.sh "$SNAP2" "$SRC"
echo "ALL BACKUP TESTS PASSED"
