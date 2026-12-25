#!/usr/bin/env bash
# Install lab tools inside ef-lab (Ubuntu 24.04) or any Debian/Ubuntu VM.
# Idempotent: safe to re-run.
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y --no-install-recommends \
  python3 python3-pip python3-venv \
  curl wget git jq \
  ca-certificates gnupg
# Node.js 22 LTS via NodeSource
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
# httpie (optional but handy)
apt-get install -y httpie 2>/dev/null || pip3 install --break-system-packages httpie || true
# verify
python3 --version
node --version
curl --version | head -1
jq --version
http --version 2>/dev/null | head -1 || echo "httpie optional"
echo "TOOLS READY"
