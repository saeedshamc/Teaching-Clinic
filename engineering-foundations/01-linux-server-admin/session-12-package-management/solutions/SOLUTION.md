# راه‌حل تمرین‌های جلسهٔ ۱۲

## آسان
```bash
# ef-lab:
bash /workspace/pkg-lab.sh
bash /workspace/dnf-reference.sh
```

## متوسط
```bash
apt-mark hold htop
apt-get -s upgrade | grep htop   # "kept back" یا held
apt-get -s autoremove            # simulate — چیزی حذف نمی‌شود
```

## سخت
`pkg-audit.sh`:
```bash
#!/usr/bin/env bash
echo "== upgradable =="
apt list --upgradable 2>/dev/null | grep upgradable
echo "== security updates =="
apt-get -s upgrade 2>/dev/null | grep -i secur || true
```
