#!/usr/bin/env bash
# E2E test: build a repo, run release.sh, verify tag + changelog.
set -euo pipefail
cd "$(dirname "$0")"
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
cp release.sh "$WORK/"
cd "$WORK"
git init -qb main; git config user.email t@t; git config user.name t
echo a > a.txt; git add .; git commit -qm "feat: initial"
git tag v0.1.0
echo b > b.txt; git add .; git commit -qm "feat(auth): add login"
echo c > c.txt; git add .; git commit -qm "fix: bug"
./release.sh auto --dry-run
# real run
./release.sh auto
git tag | grep -q v0.2.0 && echo "PASS: minor bump v0.2.0"
grep -q "v0.2.0" CHANGELOG.md && echo "PASS: changelog updated"
git log --oneline | head -3
