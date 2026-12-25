# راه‌حل تمرین‌های جلسهٔ ۲۰

## آسان
```bash
cd src && python -m pytest test_pcap_summary.py -v   # 4 passed
python pcap_summary.py < tcpdump-sample.txt
bash /workspace/net-diag.sh   # در ef-lab
```

## متوسط
tcpdump DNS:
```bash
# ef-vm:
sudo tcpdump -i any port 53 -c 20 -nn
# همزمان: dig example.com در terminal دیگر
```
`net-diag.sh` خروجی: gateway ping، DNS OK/FAIL، port OPEN/CLOSED.

## سخت
TCP flags: regex `Flags \[([^\]]+)\]` → Counter per flag combo.
`route-watch.sh`:
```bash
#!/usr/bin/env bash
while true; do
  ip route > "/tmp/route-$(date +%s).txt"
  sleep 300
done
# diff consecutive files برای تغییرات
```
