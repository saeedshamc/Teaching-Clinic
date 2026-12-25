# تمرین‌های جلسهٔ ۲۰

## آسان
۱. `pytest test_pcap_summary.py` را اجرا کنید.
۲. `pcap_summary.py < tcpdump-sample.txt` را اجرا و خروجی را تفسیر کنید.

## متوسط
۳. `net-diag.sh` را در ef-lab اجرا و هر بخش را توضیح دهید.
۴. `tcpdump -i any port 53 -c 20` را در ef-vm اجرا و DNS queries را ببینید.

## سخت
۵. `pcap_summary.py` را گسترش دهید تا TCP flags (SYN/ACK/PSH) را هم بشمارد.
۶. یک `route-watch.sh` بنویسید که هر ۵ دقیقه `ip route` را لاگ کند و diff بگیرد.
