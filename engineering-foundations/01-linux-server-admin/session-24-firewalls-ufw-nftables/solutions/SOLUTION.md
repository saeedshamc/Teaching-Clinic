# راه‌حل تمرین‌های جلسهٔ ۲۴

## آسان
```bash
cd src && python -m pytest test_nft_audit.py -v   # 2 passed
python nft_audit.py nftables.conf                  # 8 PASS
```

## متوسط
ufw-lab در ef-vm — `ufw status numbered` خروجی شماره‌دار می‌دهد.
nftables برای API:
```nft
tcp dport 8080 ct state new accept
# و policy input drop — فقط 8080 باز
```

## سخت
fail2ban nftables action (`/etc/fail2ban/action.d/nftables.conf`):
```ini
[Definition]
actionban = nft add element inet f2b table ip f2b { <ip> }
actionunban = nft delete element inet f2b table ip f2b { <ip> }
# + table inet f2b { set ip { type ipv4_addr; } chain input { type filter hook input priority -1; ip saddr @ip drop } }
```
