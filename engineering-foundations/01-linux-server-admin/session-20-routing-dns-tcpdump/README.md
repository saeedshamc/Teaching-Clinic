# جلسهٔ ۲۰ — Routing، DNS و tcpdump

## اهداف یادگیری
- routing table و `ip route`
- DNS resolution chain و troubleshooting
- tcpdump برای packet capture و analysis
- traceroute/mtr

## پیش‌نیازها
- جلسهٔ ۱۹

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — routing table

```bash
ip route
# default via 192.168.1.1 dev eth0 proto dhcp src 192.168.1.10 metric 100
# 192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.10
# 172.17.0.0/16 dev docker0 proto kernel scope link src 172.17.0.1
```

- **default route** = gateway برای IPهای ناشناخته
- **connected route** = subnetهای مستقیم روی interface
- **metric** = priority وقتی چند route هست

```bash
ip route get 8.8.8.8        # کدام route برای این IP؟
ip route add 10.0.0.0/8 via 192.168.1.1   # static (temporary)
ip route del 10.0.0.0/8
```

## مبحث ۲ — DNS resolution chain

```
app → NSS (/etc/nsswitch.conf) → /etc/hosts → DNS (/etc/resolv.conf) → cached
```

```bash
cat /etc/resolv.conf          # nameserver 8.8.8.8
dig example.com               # A record + full chain
dig +short example.com        # فقط IP
dig example.com @8.8.8.8      # query specific server
dig -x 93.184.216.34          # reverse DNS
dig example.com MX            # mail servers
dig example.com TXT           # TXT records
nslookup example.com          # ساده‌تر
getent hosts example.com      # NSS-aware
```

## مبحث ۳ — tcpdump

```bash
# capture روی interface
tcpdump -i eth0                          # all packets
tcpdump -i eth0 port 80                  # port 80
tcpdump -i eth0 host 192.168.1.5         # specific host
tcpdump -i eth0 'tcp port 443 and host 10.0.0.1'
tcpdump -i eth0 -w capture.pcap          # save to file
tcpdump -r capture.pcap                  # read file
tcpdump -nn -i eth0                      # no DNS resolution (faster)
tcpdump -c 100 -i eth0                   # first 100 packets only
```

BPF syntax: `port`, `host`, `net`, `src`, `dst`, `tcp`, `udp`, `icmp`, `and`, `or`, `not`, `portrange`.

## مبحث ۴ — traceroute/mtr

```bash
traceroute 8.8.8.8          # hops با TTL
dig +trace 8.8.8.8          # trace هم با dig
mtr 8.8.8.8                 # continuous ping per hop
```

## مبحث ۵ — تحلیل capture

`src/pcap_summary.py` خروجی `tcpdump -nn` را parse می‌کند: top talkers، ports، unique pairs — ۴ تست پاس.

## کد
- `src/tcpdump-sample.txt` — نمونهٔ واقعی tcpdump output
- `src/pcap_summary.py` + tests — packet analyzer
- `src/net-diag.sh` — combo diagnostic script

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| tcpdump permission denied | نیاز به root/CAP_NET_RAW | sudo یا cap_net_raw |
| DNS timeout | resolver unreachable | `dig @8.8.8.8` تست کنید — مشکل local یا upstream |
| route loop | دو route برای یک subnet | `ip route` را بررسی کنید |
| MTU blackhole | fragmentation | `ping -M do -s 1472` تست |
| tcpdump packets ولی app کار نمی‌کند | TLS encrypted — فقط metadata | `-A` برای ASCII یا tls keys |

## بهترین Practices
- `tcpdump -nn` در production (بدون DNS lookup — سریع‌تر و کمتر leak)
- capture را با `-c` یا `-G` محدود کنید
- `pcap_summary.py` را برای quick analysis قبل از Wireshark
- mtr برای continuous path monitoring

## جمع‌بندی

Routing/DNS/tcpdump را پوشش دادید — network troubleshooting پایه.

**جلسهٔ بعدی:** session-21 — SSH keys و config

## لینک‌های مرتبط
- `Network/` — TCP/IP عمیق‌تر
