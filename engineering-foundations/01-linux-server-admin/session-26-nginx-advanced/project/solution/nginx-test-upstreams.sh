#!/usr/bin/env bash
# Test upstream health — inside ef-vm.
set -u
UPSTREAMS="127.0.0.1:8000 127.0.0.1:8001 127.0.0.1:8002"
for hp in $UPSTREAMS; do
  host=${hp%:*}; port=${hp#*:}
  timeout 2 bash -c "</dev/tcp/$host/$port" 2>/dev/null \
    && echo "$hp: UP" || echo "$hp: DOWN"
done
