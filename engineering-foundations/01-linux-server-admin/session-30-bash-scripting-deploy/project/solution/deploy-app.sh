#!/usr/bin/env bash
# Generic deploy script — idempotent, safe.
# Usage: ./deploy-app.sh <type: node|python|docker> <app_dir> <deploy_root>
set -euo pipefail
cd "$(dirname "$0")"
source ./lib.sh

TYPE="${1:?type: node|python|docker}"
APP="${2:?app dir}"
ROOT="${3:?deploy root}"

case "$TYPE" in
  node)
    need node "install Node.js LTS"
    need npm "install npm"
    log "deploying node app from $APP"
    (cd "$APP" && npm ci --omit=dev 2>/dev/null || npm install --omit=dev)
    rsync_or_copy "$APP" "$ROOT/current"
    ;;
  python)
    PYBIN="$(command -v python3 || command -v python || true)"
    [ -n "$PYBIN" ] || die "missing python3/python — install Python 3"
    log "deploying python app from $APP (using $PYBIN)"
    "$PYBIN" -m venv "$ROOT/venv" 2>/dev/null || true
    if [ -x "$ROOT/venv/bin/pip" ]; then PIP="$ROOT/venv/bin/pip"; else PIP="$PYBIN -m pip"; fi
    $PIP install -q -r "$APP/requirements.txt" || true
    rsync_or_copy "$APP" "$ROOT/current"
    ;;
  docker)
    need docker "install Docker"
    log "deploying docker app from $APP"
    docker build -t "ef-app:$(date +%s)" "$APP"
    ;;
  *) die "unknown type: $TYPE" ;;
esac

log "DEPLOY OK: $TYPE -> $ROOT"
