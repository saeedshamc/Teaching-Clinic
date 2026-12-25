# پروژه: HTTPS Deployment

- `tls_check.py` را روی nginx-tls.conf اجرا و همه PASS
- `certbot-lab.sh` را در ef-vm اجرا
- nginx را با TLS config بالا بیاورید و `openssl s_client` تست کنید
- گزارش: TLS versions، cipher suites، cert expiry

## معیار موفقیت
- همهٔ tls_check PASS
- HTTPS connection موفق با TLS1.2/1.3
- HTTP→HTTPS redirect کار کند
