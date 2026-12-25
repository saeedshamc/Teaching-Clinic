# راه‌حل تمرین‌های جلسهٔ ۵

## آسان
```bash
bash src/fs-inspect.sh
bash src/link-demo.sh   # hard.txt کار می‌کند، sym.txt می‌شکند
```

## متوسط
```bash
stat /etc/passwd
stat /bin/sh            # معمولاً symlink به dash
findmnt | grep /home
```

## سخت
```bash
# در ef-vm با sudo:
mkdir -p /mnt/bindtest && mount --bind /tmp/linkdemo /mnt/bindtest
ls /mnt/bindtest
umount /mnt/bindtest
```
`/proc/1/status` → Name, State, PPid, Threads...
