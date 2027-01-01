#!/usr/bin/env bash
# Session 03 — git conventions lab: gitignore + local cert generation.
set -euo pipefail
cd "$(dirname "$0")"
LAB=$(mktemp -d)/config-lab
mkdir -p "$LAB/certs" "$LAB/src"
cd "$LAB"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== 1. .gitignore for config-heavy project =="
cat > .gitignore <<'EOF'
*.pem
*.key
.env
secrets/
certs/
*.log
node_modules/
dist/
EOF
pass ".gitignore written"

echo "== 2. Generate throwaway self-signed cert (NEVER commit) =="
openssl req -x509 -newkey rsa:2048 -keyout certs/lab.key -out certs/lab.crt \
  -days 1 -nodes -subj "//CN=lab.test" >/dev/null 2>&1
[ -f certs/lab.key ] && [ -f certs/lab.crt ] && pass "cert generated in certs/ (ignored)"

echo "== 3. Verify cert =="
SUBJ=$(openssl x509 -in certs/lab.crt -noout -subject)
echo "  $SUBJ"
echo "$SUBJ" | grep -q "lab.test" && pass "cert subject correct" || fail "bad subject"

echo "== 4. git status — certs must NOT appear =="
git init -q .
echo "server { listen 80; }" > src/nginx.conf
git add .gitignore src/nginx.conf 2>/dev/null || true
STATUS=$(git status --porcelain)
echo "$STATUS" | grep -q "certs/" && fail "certs/ is staged — gitignore broken" || pass "certs/ ignored by git"
echo "$STATUS" | grep -q "nginx.conf" && pass "src/ config is tracked" || fail "src/ not tracked"

echo "== 5. Commit conventions =="
git -c user.name="Lab" -c user.email="lab@test" commit -qm "chore: initial lab config" 2>/dev/null && pass "commit works"

echo "== Lab dir: $LAB =="
echo "== Done =="
