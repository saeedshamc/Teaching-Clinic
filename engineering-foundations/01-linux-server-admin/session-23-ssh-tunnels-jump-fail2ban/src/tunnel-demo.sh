#!/usr/bin/env bash
# SSH tunnel cheatsheet — run from YOUR machine (not the lab).
set -u
cat <<'TXT'
# Local port forward: access remote service as localhost
ssh -L 8080:localhost:3000 user@remote        # localhost:8080 → remote:3000
ssh -L 5432:db.internal:5432 user@bastion     # postgres via bastion

# Remote port forward: expose local service on remote
ssh -R 9090:localhost:3000 user@remote        # remote:9090 → your localhost:3000

# Dynamic SOCKS proxy (browse through server)
ssh -D 1080 user@remote                       # SOCKS5 on localhost:1080
# then: firefox --socks5-hostname localhost:1080  or  curl --socks5 localhost:1080

# Jump host (two hops)
ssh -J bastion.example.com internal-host      # or via config ProxyJump

# Background tunnel with autossh
autossh -M 0 -N -L 8080:localhost:3000 user@remote
TXT
