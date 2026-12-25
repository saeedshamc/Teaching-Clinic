#!/usr/bin/env bash
# systemd lab — RUN INSIDE ef-vm (real systemd; containers usually lack it).
set -euo pipefail
UNIT=ef-heartbeat.service

echo "== install unit =="
sudo cp /workspace/$UNIT /etc/systemd/system/$UNIT
sudo systemctl daemon-reload

echo "== enable + start =="
sudo systemctl enable --now $UNIT
sleep 1
sudo systemctl status $UNIT --no-pager | head -12

echo "== logs =="
sudo journalctl -u $UNIT -n 10 --no-pager

echo "== heartbeat file =="
tail -5 /tmp/ef-heartbeat.log

echo "== stop/disable =="
sudo systemctl disable --now $UNIT
sudo rm /etc/systemd/system/$UNIT
sudo systemctl daemon-reload
echo "unit removed — lab clean"
