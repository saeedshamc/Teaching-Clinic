# راه‌حل تمرین‌های جلسهٔ ۲۷

## آسان
```bash
cd src && python -m pytest test_tls_check.py -v   # 2 passed
python tls_check.py nginx-tls.conf                 # 9 PASS
```

## متوسط
certbot-lab در ef-vm → self-signed cert ساخته می‌شود.
`openssl s_client -connect localhost:443 -tls1_2` → cert details.

## سخت
`tls-grade.sh`:
```bash
#!/usr/bin/env bash
HOST=${1:-localhost}
echo | openssl s_client -connect $HOST:443 2>/dev/null | openssl x509 -noout -dates -issuer
echo | openssl s_client -connect $HOST:443 -tls1_3 2>/dev/null | grep -E 'Protocol|Cipher'
```
HSTS: `add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;`
