#!/usr/bin/env bash
# Shared helpers for deploy scripts.
set -euo pipefail

log()  { printf '[%s] %s\n' "$(date +%H:%M:%S)" "$*"; }
die()  { printf '[ERROR] %s\n' "$*" >&2; exit 1; }

# require a command or die with install hint
need() {
  command -v "$1" >/dev/null 2>&1 || die "missing: $1 — $2"
}

# idempotent directory creation
ensure_dir() { mkdir -p "$1"; }

# atomic-ish file write: write temp then mv
write_file() {
  local path="$1" content="$2"
  ensure_dir "$(dirname "$path")"
  local tmp="$path.tmp.$$"
  printf '%s\n' "$content" > "$tmp"
  mv "$tmp" "$path"
}

# copy dir contents, preferring rsync when present
rsync_or_copy() {
  local src="$1" dst="$2"
  ensure_dir "$dst"
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete "$src/" "$dst/"
  else
    rm -rf "$dst" && mkdir -p "$dst" && cp -a "$src/." "$dst/"
  fi
}
