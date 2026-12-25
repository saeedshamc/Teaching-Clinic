#!/usr/bin/env bash
# First lab: verify the toolchain end-to-end inside ef-lab.
set -euo pipefail
echo "== python =="
python3 -c "import sys; print(sys.version.split()[0])"
echo "== node =="
node -e "console.log(process.version)"
echo "== http call =="
curl -s -o /dev/null -w "%{http_code}\n" https://example.com || echo "no network"
echo "== jq =="
echo '{"ok":true}' | jq .ok
echo "LAB OK"
