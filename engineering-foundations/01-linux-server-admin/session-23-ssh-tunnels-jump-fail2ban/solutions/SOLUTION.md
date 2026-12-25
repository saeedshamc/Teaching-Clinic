# راه‌حل تمرین‌های جلسهٔ ۲۳

## آسان
```bash
bash src/tunnel-demo.sh
ssh -G internal-db | grep -E 'proxyjump|hostname|user'
```

## متوسط
```bash
# ef-vm:
apt-get install -y fail2ban
cp jail.local /etc/fail2ban/jail.local
systemctl enable --now fail2ban
fail2ban-client status sshd
# tunnel test:
ssh -L 8080:localhost:22 -N localhost &
ssh -p 8080 localhost   # از طریق tunnel
```

## سخت
`autossh-tunnel.service`:
```ini
[Unit]
Description=SSH tunnel
After=network-online.target
[Service]
ExecStart=/usr/bin/autossh -M 0 -N -L 8080:localhost:3000 user@remote
Restart=always
RestartSec=10
[Install]
WantedBy=multi-user.target
```
Match restriction: `Match User tunneluser Address 10.0.0.0/8` (بدون `!`).
