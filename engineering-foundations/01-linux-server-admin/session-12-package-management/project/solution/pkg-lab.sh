#!/usr/bin/env bash
# Package management lab — RUN INSIDE ef-lab (Debian/Ubuntu).
set -euo pipefail

echo "== detect distro =="
. /etc/os-release && echo "$PRETTY_NAME"
command -v apt-get >/dev/null && PM=apt || PM=dnf

echo "== update package lists =="
apt-get update -qq

echo "== search =="
apt-cache search "web server" | head -5
apt-cache policy nginx | head -8

echo "== install htop (small, safe) =="
DEBIAN_FRONTEND=noninteractive apt-get install -y htop >/dev/null
htop --version || true

echo "== info =="
dpkg -l htop | tail -1
dpkg -L htop | head -8

echo "== autoremove preview =="
apt-get -s autoremove | grep -c "^Remv" || true

echo "== hold a package =="
apt-mark hold htop
apt-mark showhold

echo "PKG LAB DONE"
