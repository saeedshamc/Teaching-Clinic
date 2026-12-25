# جلسهٔ ۲۴ — Firewallها: ufw و nftables

## اهداف یادگیری
- firewall concepts: inbound/outbound/forward، stateful inspection
- ufw — frontend ساده برای iptables/nftables
- nftables — firewall مدرن لینوکس
- default policies و rate limiting

## پیش‌نیازها
- جلسه‌های ۱۹–۲۳ (networking/SSH)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — مدل firewall

```
inbound → [PREROUTING] → [INPUT chain] → local process
forward → [PREROUTING] → [FORWARD chain] → out another interface
outbound → [OUTPUT chain] → [POSTROUTING] → network
```

- **policy drop** = default deny (secure)
- **policy accept** = default allow (convenient but risky)
- **stateful** = established/related traffic auto-allowed

## مبحث ۲ — ufw (ساده)

```bash
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp comment 'SSH'
ufw allow 80,443/tcp comment 'web'
ufw allow from 10.0.0.0/8 to any port 3306 comment 'mysql internal'
ufw limit 22/tcp              # rate limit
ufw status numbered           # list with numbers
ufw delete 3                  # delete rule #3
ufw --force enable            # enable (lab only!)
ufw reload
```

`src/ufw-lab.sh` — walkthrough کامل در ef-vm.

## مبحث ۳ — nftables (قدرت‌مند)

`src/nftables.conf` — sample کامل برای web server:

```nft
#!/usr/sbin/nft -f
flush ruleset
table inet filter {
    chain input {
        type filter hook input priority 0; policy drop;
        ct state established,related accept
        iif "lo" accept
        ip protocol icmp limit rate 10/second accept
        tcp dport 22 ct state new limit rate 5/minute accept
        tcp dport { 80, 443 } ct state new accept
        counter drop
    }
    chain forward { type filter hook forward priority 0; policy drop; }
    chain output  { type filter hook output priority 0; policy accept; }
}
```

```bash
nft -f /etc/nftables.conf      # apply
nft list ruleset               # show active
nft -a list ruleset            # with handles (for delete)
nft delete rule inet filter input handle 5
systemctl enable --now nftables
```

## مبحث ۴ — inet vs ip/ip6

`table inet` = both IPv4 and IPv6 در یک table — recommended برای dual-stack.

## مبحث ۵ — audit

`src/nft_audit.py` — ۸ check امنیتی روی nftables.conf. `nftables.conf` → همه PASS.

## کد
- `src/nftables.conf` — web server firewall
- `src/nft_audit.py` + tests — audit tool
- `src/ufw-lab.sh` — UFW walkthrough
- `src/fail2ban` integration — ban در nftables set (پیشرفته)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| lockout بعد از enable | SSH rule نیست یا rate limit زیاد | console access یا `ufw allow 22` قبل |
| `nft: command not found` | nftables نصب نیست | `apt install nftables` |
| rules بعد از reboot نیست | service enable نشد | `systemctl enable nftables` |
| IPv6 leak | فقط IPv4 rules | `table inet` استفاده کنید |
| Docker rules override | docker iptables chains | `-j DOCKER-USER` chain |
| nftables syntax error | `nft -c -f file` check کنید | debug با `nft -f` line-by-line |

## بهترین Practices
- `default deny incoming` همیشه
- rate limit روی SSH (fail2ban alternative)
- `ct state established,related accept` برای return traffic
- IPv6 را فراموش نکنید (`table inet`)
- version control برای firewall rules
- test در VM — هرگز مستقیم روی production بدون console

## جمع‌بندی

ufw و nftables را پوشش دادید — لایهٔ دفاعی اصلی سرور.

**جلسهٔ بعدی:** session-25 — Nginx: static و reverse proxy

## لینک‌های مرتبط
- `Docker/` — container networking firewalls
