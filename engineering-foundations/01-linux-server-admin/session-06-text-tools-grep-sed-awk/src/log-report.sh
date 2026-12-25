#!/usr/bin/env bash
# Parse app.log with grep/sed/awk — the classic trio.
set -euo pipefail
LOG="${1:-app.log}"

echo "=== 1. Errors only (grep) ==="
grep ' ERROR ' "$LOG"

echo "=== 2. Failed logins (grep + sed) ==="
grep 'login failed' "$LOG" | sed -E 's/.*user=([^ ]+).*/user=\1/'

echo "=== 3. Requests per endpoint (awk) ==="
grep -oE '(GET|POST) /api/[a-z]+' "$LOG" | sort | uniq -c | sort -rn

echo "=== 4. Latency stats for api (awk) ==="
grep '\[api\]' "$LOG" | grep -oE '[0-9]+ms' | tr -d 'ms' \
  | awk '{s+=$1; if($1>max)max=$1; n++} END {printf "count=%d avg=%.0fms max=%dms\n", n, s/n, max}'

echo "=== 5. Top IPs (awk) ==="
grep -oE 'ip=[0-9.]+' "$LOG" | cut -d= -f2 | sort | uniq -c | sort -rn | head -5
