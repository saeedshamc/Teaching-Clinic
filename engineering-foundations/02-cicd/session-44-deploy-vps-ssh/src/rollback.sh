#!/usr/bin/env bash
# Runs ON the VPS — rollback to previous release.
set -euo pipefail
APP=/srv/app
PREV=$(ls -1dt "$APP"/releases/* | sed -n '2p')
[ -n "$PREV" ] || { echo "no previous release"; exit 1; }
ln -sfn "$PREV" "$APP/current.new" && mv -T "$APP/current.new" "$APP/current"
sudo systemctl restart app
echo "ROLLED BACK to $PREV"
