# جلسهٔ ۲۲ — SSH Hardening

## اهداف یادگیری
- sshd_config security directives
- crypto algorithm pinning (Kex/Ciphers/MACs)
- auth restrictions و session limits
- audit کردن sshd_config با ابزار

## پیش‌نیازها
- جلسهٔ ۲۱ (keys/config)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چرا hardening؟

SSH defaultها برای usability هستند نه security. Brute-force password، weak crypto (SHA1, CBC)، forwarding abuse — همه attack surface هستند.

## مبحث ۲ — crypto directives

```sshconfig
KexAlgorithms curve25519-sha256,curve25519-sha256@libssh.org,diffie-hellman-group16-sha512
Ciphers chacha20-poly1305@openssh.com,aes256-gcm@openssh.com,aes128-gcm@openssh.com
MACs hmac-sha2-256-etm@openssh.com,hmac-sha2-512-etm@openssh.com
HostKeyAlgorithms ssh-ed25519,rsa-sha2-512,rsa-sha2-256
``
```

- **curve25519** = modern fast key exchange
- **chacha20-poly1305** = fast on mobile/ARM
- **AES-GCM** = hardware-accelerated
- حذف: `diffie-hellman-group14-sha1`, `aes128-cbc`, `hmac-sha1`

## مبحث ۳ — auth hardening

```sshconfig
PermitRootLogin prohibit-password    # root: key-only یا no
PasswordAuthentication no            # keys only
PubkeyAuthentication yes
AuthenticationMethods publickey      # فقط publickey
MaxAuthTries 3                       # brute-force limit
MaxSessions 4
LoginGraceTime 30                    # seconds for auth
PermitEmptyPasswords no
```

## مبحث ۴ — session/forwarding restrictions

```sshconfig
ClientAliveInterval 300              # keepalive
ClientAliveCountMax 2
AllowTcpForwarding no                # prevent tunneling abuse (or yes if needed)
X11Forwarding no
AllowAgentForwarding no
PermitTunnel no
GatewayPorts no
```

اگر به port forwarding نیاز دارید → `Match User deploy` block جداگانه.

## مبحث ۵ — audit

`src/sshd_audit.py` — ۹ check امنیتی را روی sshd_config می‌زند. `sshd_config_hardened` → همه PASS.

```bash
sshd -t                          # syntax check (در ef-vm)
sshd -T | grep passwordauth      # effective config
systemctl reload ssh             # apply بدون drop connections
```

## کد
- `src/sshd_config_hardened` — کانفیگ کامل hardened
- `src/sshd_audit.py` + tests — audit tool (۲ تست پاس)
- `src/ssh-harden-lab.sh` — apply در ef-vm

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| lockout بعد از hardening | PasswordAuthentication no ولی key نیست | console/VM console access داشته باشید |
| crypto algorithm mismatch | client قدیمی | `ssh -Q` algorithms client را چک کنید |
| `sshd -t` error | syntax | line-by-line چک — whitespace matters |
| service reload نشد | systemd unit name | `systemctl status ssh` یا `sshd` |
| forwarding کار نمی‌کند | AllowTcpForwarding no | `Match` block برای user خاص |

## بهترین Practices
- اول `sshd -T` effective config را ببینید (defaults + overrides)
- `Match` blocks برای per-user/per-group policies
- `AllowUsers`/`AllowGroups` برای whitelist
- backup sshd_config قبل از تغییر
- test در VM — هرگز مستقیم روی production بدون console access

## جمع‌بندی

sshd hardening را با audit tool پوشش دادید — سطح حملهٔ SSH را کم کردید.

**جلسهٔ بعدی:** session-23 — SSH tunnels، jump hosts و fail2ban

## لینک‌های مرتبط
- `06-web-cyber-security/session-22` — SSH در security context
