#!/usr/bin/env bash
# Retry health check.
set -euo pipefail
URL="${1:?usage: health-check.sh <url>}"
TRIES="${2:-10}"; SLEEP="${3:-3}"
for i in $(seq 1 "$TRIES"); do
  if curl -sf "$URL" >/dev/null 2>&1; then echo "healthy after $i tries"; exit 0; fi
  sleep "$SLEEP"
done
echo "unhealthy after $TRIES tries" >&2; exit 1
