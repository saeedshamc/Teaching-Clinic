# راه‌حل تمرین‌های جلسهٔ ۱۳

## آسان
```bash
bash /workspace/proc-lab.sh   # در ef-lab
python3 sig-demo.py & sleep 1 && kill -TERM $!
```

## متوسط
```bash
ps -ef --forest | less        # tree view
nohup sleep 600 > /dev/null 2>&1 &
disown
exit                          # terminal بسته می‌شود
ps aux | grep 'sleep 600'     # هنوز هست
```

## سخت
`proc-report.sh`:
```bash
#!/usr/bin/env bash
echo "== TOP CPU =="
ps -eo pid,%cpu,%mem,cmd --sort=-%cpu | head -11
echo "== TOP MEM =="
ps -eo pid,%mem,%cpu,cmd --sort=-%mem | head -11
```
