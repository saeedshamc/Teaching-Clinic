#!/usr/bin/env bash
# Idempotent backup script — rsync + tar + retention.
# Usage: ./backup.sh <source_dir> <dest_dir> [--dry-run]
set -euo pipefail

SRC="${1:?usage: backup.sh <src> <dst> [--dry-run]}"
DST="${2:?usage: backup.sh <src> <dst> [--dry-run]}"
DRY="${3:-}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
STAMP="$(date +%Y%m%d-%H%M%S)"

mkdir -p "$DST"

echo "== sync $SRC -> $DST/latest =="
if command -v rsync >/dev/null 2>&1; then
  SYNC=(rsync -a --delete)
  [ "$DRY" = "--dry-run" ] && SYNC+=( -n -v ) || SYNC+=( -v )
  "${SYNC[@]}" "$SRC/" "$DST/latest/"
else
  # fallback: cp -a (no incremental delete — recreate latest)
  rm -rf "$DST/latest" && mkdir -p "$DST/latest"
  cp -a "$SRC/." "$DST/latest/"
fi

echo "== snapshot tar.gz =="
SNAP="$DST/snapshots/snapshot-$STAMP.tar.gz"
mkdir -p "$DST/snapshots"
tar -czf "$SNAP" -C "$SRC" .
echo "snapshot: $SNAP"

echo "== prune snapshots older than $RETENTION_DAYS days =="
find "$DST/snapshots" -name 'snapshot-*.tar.gz' -mtime "+$RETENTION_DAYS" -print -delete

echo "== verify latest =="
diff -r --brief "$SRC" "$DST/latest" >/dev/null 2>&1 && echo "VERIFIED: latest is in sync" || echo "WARN: differences found"
