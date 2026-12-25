#!/usr/bin/env bash
# Combined network diagnostic — read-only.
set -u
GW=$(ip route 2>/dev/null | awk '/^default/{print $3; exit}')

echo "== gateway: ${GW:-none} =="
[ -n "$GW" ] && ping -c 2 -W 2 "$GW" || echo "no gateway"

echo "== DNS =="
cat /etc/resolv.conf | grep -v '^#'
getent hosts github.com >/dev/null 2>&1 && echo "DNS: OK" || echo "DNS: FAIL"

echo "== connectivity tests =="
for hp in github.com:443 google.com:80; do
  host=${hp%:*}; port=${hp#*:}
  timeout 3 bash -c "</dev/tcp/$host/$port" 2>/dev/null \
    && echo "$hp: OPEN" || echo "$hp: CLOSED/FAIL"
done

echo "== traceroute (first 5 hops) =="
command -v traceroute >/dev/null && traceroute -m 5 -w 2 github.com 2>/dev/null | head -8 || echo "traceroute not installed"
