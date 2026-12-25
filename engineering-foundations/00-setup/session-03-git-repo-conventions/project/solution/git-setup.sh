#!/usr/bin/env bash
# Git identity + repo bootstrap for Engineering Foundations.
# Run inside your clone of Taching-Clinic or a fresh repo.
set -euo pipefail

echo "== identity =="
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global pull.rebase false

echo "== verify =="
git config --global --list | grep -E "user\.|init\."

echo "== first commit (in an empty repo) =="
# mkdir -p demo && cd demo && git init
# git add . && git commit -m "chore: initial commit"
echo "DONE — set real name/email before committing"
