# راه‌حل تمرین‌های جلسهٔ ۱۰

## آسان
```bash
cd src && python -m pytest test_aclcheck.py -v   # 5 passed
# ef-lab:
bash /workspace/acl-lab.sh
getfacl report.txt
```

## متوسط
Default ACL:
```bash
mkdir -p /tmp/shared && setfacl -d -m u:alice:rwx /tmp/shared
touch /tmp/shared/newfile && getfacl /tmp/shared/newfile   # باید alice:rwx داشته باشد
```

## سخت
`acl-backup.sh`:
```bash
#!/usr/bin/env bash
DIR=${1:?usage: acl-backup.sh <dir>}
getfacl -R "$DIR" > "${DIR//\//_}-acl.txt"
# restore: setfacl --restore="${DIR//\//_}-acl.txt"
```
mask attack با aclcheck: `aces=[ACE('user','alice',P('rwx')),ACE('mask',None,P('r')),ACE('other',None,P(''))]` → effective={'r'}
