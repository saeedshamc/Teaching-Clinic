#!/usr/bin/env bash
# Runs ON the VPS — release management.
# Usage: ./deploy-remote.sh <artifact.tar.gz>
set -euo pipefail
ART="$1"
APP=/srv/app
VER="$(date +%Y%m%d-%H%M%S)"
REL="$APP/releases/$VER"
mkdir -p "$REL"
tar -xzf "$ART" -C "$REL"
ln -sfn "$REL" "$APP/current.new"
mv -T "$APP/current.new" "$APP/current"
sudo systemctl restart app
sleep 2
systemctl is-active --quiet app && echo "DEPLOY OK $VER" || { echo "DEPLOY FAILED"; exit 1; }
# keep last 5 releases
ls -1dt "$APP"/releases/* | tail -n +6 | xargs -r rm -rf
