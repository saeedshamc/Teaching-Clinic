#!/usr/bin/env bash
# Shell drills — safe, read-only-ish commands for learning.
set -u
echo "== whoami / pwd / hostname =="
whoami; pwd; hostname
echo "== navigation =="
cd /tmp && pwd && ls -la | head -5 && cd - >/dev/null
echo "== quoting =="
name="world"; echo "hello $name"; echo 'literal $name'
echo "== redirection =="
echo "line1" > /tmp/drill.txt && echo "line2" >> /tmp/drill.txt && cat /tmp/drill.txt
echo "== pipes =="
seq 1 5 | grep -E '^[24]$' | wc -l
echo "== job control =="
sleep 30 & job; kill %1 2>/dev/null; jobs
echo "DONE"
