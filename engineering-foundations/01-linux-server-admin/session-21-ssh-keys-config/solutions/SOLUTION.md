# راه‌حل تمرین‌های جلسهٔ ۲۱

## آسان
```bash
cd src && python -m pytest test_sshkey_parse.py -v   # 4 passed
ssh -G ef-vm | grep -E 'hostname|user|identityfile'  # effective config
```

## متوسط
`ssh-lab.sh` در ef-vm:
```bash
ssh-keygen -t ed25519 -f ~/.ssh/test_key   # با passphrase
eval $(ssh-agent) && ssh-add ~/.ssh/test_key
ssh-add -l
```

## سخت
command= detection: `if 'command=' in opts: return {'restricted': True}`.
`ssh-audit.sh`:
```bash
#!/usr/bin/env bash
awk '{print $1, $2}' ~/.ssh/authorized_keys | grep -v '^#' | while read opts type; do
  case "$type" in ssh-dss|ssh-rsa) echo "WEAK: $type";; esac
done
# برای rsa length: ssh-keygen -lf keyfile
```
