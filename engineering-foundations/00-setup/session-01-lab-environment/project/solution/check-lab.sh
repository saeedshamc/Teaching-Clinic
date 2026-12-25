#!/usr/bin/env bash
# Lab environment verification script — run on your machine.
# Safe: read-only checks only.
set -u
pass=0; fail=0

check() {
  if eval "$2" >/dev/null 2>&1; then
    printf "  [OK]   %s\n" "$1"; pass=$((pass+1))
  else
    printf "  [FAIL] %s\n" "$1"; fail=$((fail+1))
  fi
}

echo "== Git =="
check "git installed"      "command -v git"
check "git identity set"   "git config user.name && git config user.email"

echo "== Editors =="
check "code (VS Code)"     "command -v code"
check "vim/nvim"           "command -v vim || command -v nvim"

echo "== Containers/VM =="
check "docker CLI"         "command -v docker"
check "docker daemon"      "docker info"
check "docker compose"     "docker compose version"

echo "== Linux access (pick one) =="
check "WSL2"               "wsl.exe -l -q 2>/dev/null | grep -qi ubuntu || grep -qi microsoft /proc/version"
check "multipass"          "command -v multipass"
check "virtualbox"         "command -v VBoxManage"

echo "== Summary =="
echo "passed=$pass failed=$fail"
[ "$fail" -eq 0 ]
