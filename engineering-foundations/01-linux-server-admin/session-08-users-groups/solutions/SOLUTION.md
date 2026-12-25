# راه‌حل تمرین‌های جلسهٔ ۸

## آسان
```bash
bash src/user-inspect.sh
# داخل ef-lab:
docker exec -it ef-lab bash
bash /workspace/user-lab.sh
```

## متوسط
```bash
useradd -r -s /usr/sbin/nologin myservice
su - myservice   # باید fail شود
chage -l alice   # password aging info
passwd -S alice  # status: P=usable L=locked NP=no password
```

## سخت
`audit-users.sh`:
```bash
#!/usr/bin/env bash
echo "== users with nologin/false shell =="
grep -E '/(nologin|false)$' /etc/passwd | cut -d: -f1,7
echo "== users without password =="
passwd -S -a | awk '$2=="NP" {print $1}'
echo "== users with empty password =="
passwd -S -a | awk '$2=="P" && $4=="0" {print $1}'
```
