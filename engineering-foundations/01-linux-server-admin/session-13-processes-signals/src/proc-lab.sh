#!/usr/bin/env bash
# Process lab — safe in ef-lab.
set -euo pipefail

echo "== my shell PID =="
echo "shell PID: $$  PPID: $PPID"

echo "== ps basics =="
ps -ef | head -10
ps aux | grep -E 'bash|sleep' | grep -v grep

echo "== start background sleeper =="
sleep 300 &
SLEEP_PID=$!
echo "sleeper PID: $SLEEP_PID"
ps -o pid,ppid,stat,cmd -p "$SLEEP_PID"

echo "== nice/renice =="
nice -n 10 sleep 60 &
NICE_PID=$!
renice -n 5 -p "$NICE_PID" 2>/dev/null || true
ps -o pid,ni,cmd -p "$NICE_PID" 2>/dev/null || true

echo "== signals =="
kill -TERM "$SLEEP_PID" 2>/dev/null || true
sleep 0.2
ps -p "$SLEEP_PID" >/dev/null 2>&1 && echo "still alive (TERM ignored?)" || echo "TERM worked"
kill -0 $$ && echo "self alive"

echo "== /proc inspection =="
ls /proc/$$/ | head -10
cat /proc/$$/status | grep -E 'Name|State|PPid|Threads'

echo "== top snapshot =="
top -b -n 1 | head -15

echo "PROC LAB DONE"
