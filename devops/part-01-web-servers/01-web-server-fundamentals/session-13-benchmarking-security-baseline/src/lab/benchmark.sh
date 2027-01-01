#!/usr/bin/env bash
# Benchmark nginx with wrk inside a container (williamyeh/wrk).
set -euo pipefail
cd "$(dirname "$0")"

URL="http://host.docker.internal:18093/"
# host.docker.internal works with --add-host on Linux; verify reachability first.
if ! docker run --rm --add-host=host.docker.internal:host-gateway \
    curlimages/curl:latest -s --max-time 3 "$URL" >/dev/null 2>&1; then
  GW=$(docker network inspect bridge --format '{{(index .IPAM.Config 0).Gateway}}' 2>/dev/null || echo "172.17.0.1")
  URL="http://$GW:18093/"
fi

echo "== Benchmark: wrk -t2 -c50 -d10s $URL =="
docker run --rm --add-host=host.docker.internal:host-gateway \
  williamyeh/wrk -t2 -c50 -d10s "$URL"
