#!/usr/bin/env bash
# Network inspection — read-only.
set -u
echo "== interfaces =="
ip -brief addr 2>/dev/null || ifconfig -a 2>/dev/null || ipconfig
echo
echo "== routes =="
ip route 2>/dev/null || route -n 2>/dev/null || netstat -rn
echo
echo "== listening sockets =="
ss -tlnp 2>/dev/null || netstat -tlnp 2>/dev/null || true
echo
echo "== DNS resolution test =="
getent hosts github.com || nslookup github.com || true
echo
echo "== default gateway =="
ip route | grep default || true
