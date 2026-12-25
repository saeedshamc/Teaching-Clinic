# جلسهٔ ۲۳ — SSH Tunnels، Jump Hosts و fail2ban

## اهداف یادگیری
- SSH port forwarding (local/remote/dynamic)
- ProxyJump برای bastion hosts
- fail2ban برای brute-force protection
- Match blocks برای per-user policies

## پیش‌نیازها
- جلسه‌های ۲۱–۲۲

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — SSH tunnels

```bash
# Local forward: localhost:PORT → remote:REMOTE_PORT
ssh -L 8080:localhost:3000 user@remote
# بعد http://localhost:8080 = remote:3000

# Remote forward: remote:PORT → your localhost
ssh -R 9090:localhost:3000 user@remote
# بعد روی remote: http://localhost:9090 = your machine:3000

# Dynamic SOCKS proxy
ssh -D 1080 user@remote
# browser/curl از SOCKS5 روی localhost:1080 استفاده می‌کند
```

## مبحث ۲ — Jump hosts (ProxyJump)

```bash
# یک‌خطی
ssh -J bastion.example.com internal-db.example.com

# یا در ~/.ssh/config:
Host bastion
    HostName bastion.example.com
    User admin

Host internal-db
    HostName 10.0.0.5
    User dbadmin
    ProxyJump bastion

# بعد: ssh internal-db
```

## مبحث ۳ — Match blocks

```sshconfig
# همه‌جا forwarding ممنوع (session-22)
AllowTcpForwarding no

# فقط برای tunneluser مجاز
Match User tunneluser
    AllowTcpForwarding yes
    PermitTunnel yes

# فقط از subnet داخلی
Match User tunneluser Address !10.0.0.0/8
    ForceCommand /bin/false
```

## مبحث ۴ — fail2ban

daemon که لاگ auth را می‌خواند و IPهای brute-force را ban می‌کند:

```bash
apt-get install fail2ban
# /etc/fail2ban/jail.local:
[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 5

[sshd]
enabled = true
maxretry = 3
bantime = 24h

systemctl enable --now fail2ban
fail2ban-client status sshd    # banned IPs
fail2ban-client unban 1.2.3.4  # manual unban
```

`src/fail2ban-jail.local` — sample کامل. `src/fail2ban-status.sh` — status checker.

## مبحث ۵ — autossh برای persistent tunnels

```bash
autossh -M 0 -N -L 8080:localhost:3000 user@remote
# -M 0 = disable monitoring port (systemdrecommended)
# systemd unit برای always-on tunnel
```

## کد
- `src/jump-ssh-config` — ProxyJump examples
- `src/fail2ban-jail.local` — jail config
- `src/sshd-match-tunnel.conf` — Match blocks
- `src/tunnel-demo.sh` — cheatsheet
- `src/fail2ban-status.sh` — status tool

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| tunnel connect نمی‌شود | forwarding disabled در sshd | Match block یا AllowTcpForwarding yes |
| `administratively prohibited` | ForceCommand یا Match restriction | sshd_config را چک کنید |
| ProxyJump timeout | bastion unreachable | bastion را جدا تست کنید |
| fail2ban ban خودتان | چند بار پسورد غلط | `fail2ban-client unban IP` |
| tunnel بعد از sleep مرد | TCP timeout | `ServerAliveInterval 60` در client config |
| autossh loop | connection flap | لاگ autossh را ببینید — شاید port conflict |

## بهترین Practices
- tunnels را با systemd unit مدیریت کنید (نه manual)
- `-N` برای tunnel-only (no shell)
- `ExitOnForwardFailure=yes` در client config
- fail2ban را با monitoring combine کنید (session-28)
- برای production tunnels → WireGuard/Tailscale بهتر از SSH tunneling است

## جمع‌بندی

SSH tunnels/jump/fail2ban را پوشش دادید — network access patterns پیچیده.

**جلسهٔ بعدی:** session-24 — firewalls: ufw و nftables

## لینک‌های مرتبط
- `Network/` — port forwarding concepts
