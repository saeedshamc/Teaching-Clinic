# جلسهٔ ۱۶۳ — Container & Server Hardening

## اهداف یادگیری
- Container security best practices
- Docker hardening (non-root, read-only, capabilities)
- Linux server hardening checklist
- SSH/sysctl audit
- Dockerfile و docker-compose security audit
- Defense in depth

## پیش‌نیازها
- session-22 (SSH hardening)، 24 (firewall)، 160 (secrets)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Container Security

```
❌ docker run --privileged -v /:/host myimage
✅ docker run --read-only --cap-drop ALL --security-opt no-new-privileges:true \
     --user 1000:1000 --memory 512m --pids-limit 100 myimage
```

**Key controls:**
- Non-root user (`USER 1000` در Dockerfile)
- Read-only root filesystem (`--read-only`)
- Drop all capabilities (`--cap-drop ALL`)
- No new privileges (`--security-opt no-new-privileges:true`)
- Resource limits (memory, CPU, pids)
- tmpfs برای `/tmp` با `noexec,nosuid`

## مبحث ۲ — Dockerfile Hardening

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt \
    && rm -rf /var/lib/apt/lists/*
COPY . .
RUN useradd -r -u 1000 appuser && chown -R appuser /app
USER appuser
EXPOSE 8000
CMD ["gunicorn", "app:app"]
```

**❌ Issues:**
- `USER root` یا بدون USER
- `ENV SECRET=value` — secrets در image layers
- `ADD https://...` — unverified download
- `:latest` tag — non-deterministic
- apt cache not cleaned — larger image

## مبحث ۳ — Server Hardening Levels

| Level | Controls |
|---|---|
| Basic | SSH keys, firewall, updates, no root login |
| Intermediate | Fail2ban, auditd, AppArmor, log aggregation |
| Advanced | 2FA SSH, IDS, FIM, container security, pentest |
| Paranoid | Read-only FS, no shell, immutable infra, zero-trust |

## مبحث ۴ — SSH Audit

```
PermitRootLogin no          # No root login
PasswordAuthentication no   # Keys only
PubkeyAuthentication yes    # Enable pubkey
MaxAuthTries 3              # Limit attempts
X11Forwarding no            # No X11
AllowTcpForwarding no       # No tunneling (unless needed)
```

## مبحث ۵ — Sysctl Kernel Hardening

```
net.ipv4.ip_forward = 0              # No routing
net.ipv4.conf.all.rp_filter = 1      # Anti-spoofing
net.ipv4.conf.all.accept_redirects = 0  # No ICMP redirects
net.ipv4.tcp_syncookies = 1          # SYN flood protection
kernel.randomize_va_space = 2        # Full ASLR
fs.protected_hardlinks = 1           # Hardlink protection
fs.protected_symlinks = 1            # Symlink protection
```

## مبحث ۶ — کد

`src/hardening.py`:
- `ContainerConfig` — hardened container config + Dockerfile/run generators
- `ServerHardening` — checklist + SSH/sysctl auditors
- `ContainerAuditor` — Dockerfile + compose security audit

`src/test_hardening.py` — ۷ تست.

## مبحث ۷ — CIS Benchmarks

- **CIS Docker Benchmark** — container hardening
- **CIS Linux Benchmark** — OS hardening
- **DISA STIG** — military/ government standards
- **NSA hardening guides** — defense in depth

## کد
- Container config + SSH/sysctl audit + Dockerfile/compose audit — ۷ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Container escape | privileged mode | drop ALL caps |
| Root in container | no USER directive | non-root user |
| SSH brute force | password auth | keys only + fail2ban |
| Kernel exploit | weak sysctl | hardening parameters |
| Secret in image | ENV in Dockerfile | secrets management |

## بهترین Practices
- [ ] Non-root container user
- [ ] Read-only root filesystem
- [ ] Drop all capabilities
- [ ] No privileged mode
- [ ] Resource limits
- [ ] SSH keys only + fail2ban
- [ ] Regular security updates
- [ ] CIS benchmark compliance
- [ ] Minimal base images
- [ ] Multi-stage builds

## جمع‌بندی

Container و server hardening را آموختید — از Dockerfile تا SSH تا kernel parameters.

**جلسهٔ بعدی:** session-164 — Security Testing & Responsible Disclosure (پایان فاز ۹)

## لینک‌های مرتبط
- session-22 — SSH hardening
- session-24 — firewall
- session-160 — secrets management
- session-161 — supply chain security
- session-162 — logging & incident response
