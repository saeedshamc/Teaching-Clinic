#!/usr/bin/env bash
# Self-hosted runner setup — run on the runner machine.
# Usage: RUNNER_TOKEN=xxx ./runner-setup.sh
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/org/repo}"
RUNNER_VERSION="2.321.0"
DIR="${RUNNER_DIR:-$HOME/actions-runner}"

need() { command -v "$1" >/dev/null || { echo "missing $1"; exit 1; }; }
need curl; need tar

mkdir -p "$DIR" && cd "$DIR"
if [ ! -f config.sh ]; then
  curl -fsSL -o runner.tar.gz "https://github.com/actions/runner/releases/download/v${RUNNER_VERSION}/actions-runner-linux-x64-${RUNNER_VERSION}.tar.gz"
  tar xzf runner.tar.gz
fi

if [ ! -f .runner ]; then
  ./config.sh --url "$REPO_URL" --token "${RUNNER_TOKEN:?set RUNNER_TOKEN}" --unattended --ephemeral --labels "linux,gpu" || true
fi

echo "== install as service =="
sudo ./svc.sh install || sudo ./svc.sh start
echo "runner setup done in $DIR"
