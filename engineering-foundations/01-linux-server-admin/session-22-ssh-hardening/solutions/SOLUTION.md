# راه‌حل تمرین‌های جلسهٔ ۲۲

## آسان
```bash
cd src && python -m pytest test_sshd_audit.py -v   # 2 passed
python sshd_audit.py sshd_config_hardened           # 9 PASS
```

## متوسط
```sshconfig
# آخر sshd_config:
Match User deploy
    AllowTcpForwarding yes
    PermitTunnel yes
    X11Forwarding no
```
`sshd -T` → effective config بعد از همهٔ overrides.

## سخت
AllowUsers check:
```python
if 'allowusers' not in kv:
    results.append(('AllowUsers/AllowGroups set', False, 'MISSING'))
```
rollback:
```bash
sudo cp /etc/ssh/sshd_config.bak.TIMESTAMP /etc/ssh/sshd_config
sudo sshd -t && sudo systemctl reload ssh
```
