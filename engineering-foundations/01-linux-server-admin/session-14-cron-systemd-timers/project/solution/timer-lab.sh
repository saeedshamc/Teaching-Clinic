#!/usr/bin/env bash
# systemd timer lab — RUN INSIDE ef-vm (real systemd, not container).
set -euo pipefail

echo "== cron availability =="
command -v crontab && crontab -l 2>/dev/null || echo "no crontab"
command -v systemctl && systemctl --version | head -1

echo "== cron service =="
systemctl status cron --no-pager 2>/dev/null | head -4 || \
  systemctl status crond --no-pager 2>/dev/null | head -4 || true

echo "== list timers =="
systemctl list-timers --all --no-pager | head -10

echo "== create a user timer example =="
cat > /tmp/ef-heartbeat.timer <<'UNIT'
[Unit]
Description=EF heartbeat timer (lab)

[Timer]
OnCalendar=*:0/5
Persistent=true

[Install]
WantedBy=timers.target
UNIT
cat > /tmp/ef-heartbeat.service <<'UNIT'
[Unit]
Description=EF heartbeat service (lab)

[Service]
Type=oneshot
ExecStart=/bin/echo "heartbeat $(date)" >> /tmp/ef-heartbeat.log
UNIT
echo "timer+service written to /tmp — see README for install steps"

echo "TIMER LAB DONE"
