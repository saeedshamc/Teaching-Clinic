#!/usr/bin/env bash
# Check image size — run after docker build.
set -euo pipefail
IMG="${1:?usage: image-check.sh <image>}"
if command -v docker >/dev/null 2>&1; then
  docker images "$IMG" --format "{{.Repository}}:{{.Tag}} {{.Size}}"
  docker history "$IMG" --format "{{.Size}}\t{{.CreatedBy}}" | head -10
else
  echo "docker not available — skipping"
fi
