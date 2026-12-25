# جلسهٔ ۱۹ — Networking Fundamentals

## اهداف یادگیری
- interfaces، IP، netmask، CIDR
- `ip` command family (جایگزین ifconfig/route)
- `ss` برای sockets، DNS resolution
- routing basics

## پیش‌نیازها
- جلسه‌های ۱۷–۱۸

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — مدل TCP/IP

- IP address: logical address (IPv4: 32bit، IPv6: 128bit)
- netmask/CIDR: کدام bitها network هستند
- gateway: router به بیرون subnet
- DNS: name → IP

## مبحث ۲ — ip command

```bash
ip addr                 # یا ip -brief addr — interfaces + IPs
ip link                 # interfaces + MAC + state
ip route                # routing table
ip neigh                # ARP cache
ip -s link              # statistics
```

`ifconfig`/`route`/`netstat` legacy هستند — `ip` و `ss` مدرن‌اند.

## مبحث ۳ — ss (socket statistics)

```bash
ss -tlnp     # TCP listening + process
ss -ulnp     # UDP
ss -tnp      # established connections
ss -s        # summary stats
ss -tan | grep :80
```

## مبحث ۴ — DNS

```bash
cat /etc/resolv.conf       # nameservers
cat /etc/nsswitch.conf      # resolution order
dig example.com             # detailed (apt install dnsutils)
nslookup example.com        # simple
getent hosts example.com    # via NSS
host example.com            # simple
```

## مبحث ۵ — routing

```bash
ip route                    # main table
ip route get 8.8.8.8        # route for specific IP
ip rule                    # policy routing
traceroute 8.8.8.8          # path (apt install traceroute)
mtr 8.8.8.8                 # continuous traceroute
```

## مبحث ۶ — CIDR math

`192.168.1.0/24` یعنی ۲۵۶ address (254 host). `src/ipcalc.py` این را حساب می‌کند — ۴ تست پاس.

## کد
- `src/net-inspect.sh` — ip/ss/dig inspection (read-only)
- `src/ipcalc.py` + tests — CIDR/subnet calculator

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `Network is unreachable` | route نیست | `ip route` چک کنید |
| DNS کار نمی‌کند | resolv.conf خالی | nameserver اضافه کنید |
| IP conflict | دو host یک IP | arp-scan یا تغییر IP |
| service listen نمی‌کند | bind به wrong interface | `ss -tlnp` ببینید |
| MTU issues | packet fragmentation | `ping -M do -s 1472 host` تست |

## بهترین Practices
- `ip -brief` برای اسکریپت‌ها (خروجی parse-friendly)
- `ss` به‌جای netstat
- `/etc/hosts` برای local overrides
- IPv6 dual-stack را در نظر بگیرید

## جمع‌بندی

مدل شبکه و ابزارهای `ip`/`ss`/`dig` را پوشش دادید.

**جلسهٔ بعدی:** session-20 — routing، DNS و tcpdump

## لینک‌های مرتبط
- `Network/` — دورهٔ کامل شبکه
