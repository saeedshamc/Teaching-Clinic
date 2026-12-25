#!/usr/bin/env bash
# Simulate GitHub Flow in a temp repo.
set -euo pipefail
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
cd "$WORK"
git init -q -b main
git config user.email t@t; git config user.name t

echo "# app" > README.md
git add . && git commit -qm "chore: init"
echo "v1" > app.txt && git add . && git commit -qm "feat: add app v1"

echo "== feature branch =="
git checkout -qb feature/login
echo "login code" > login.txt && git add . && git commit -qm "feat(auth): add login"

echo "== simulate CI on feature =="
bash -c 'test -f login.txt && echo "CI: tests pass"'

echo "== PR merge to main =="
git checkout -q main
git merge -q --no-ff feature/login -m "Merge pull request #1"

echo "== tag release =="
git tag -a v0.1.0 -m "release 0.1.0"
git log --oneline --graph --all
