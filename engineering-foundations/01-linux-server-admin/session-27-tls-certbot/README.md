# جلسهٔ ۲۷ — TLS با Let's Encrypt و certbot

## اهداف یادگیری
- TLS/SSL concepts: handshake، certificates، chain
- certbot برای Let's Encrypt automation
- nginx TLS best practices
- HSTS، OCSP stapling، session resumption
- certificate renewal

## پیش‌نیازها
- جلسه‌های ۲۵–۲۶ (nginx)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — TLS چیست؟

- **Certificate** = public key + identity + signature از CA
- **Chain** = leaf → intermediate → root (client به root trust دارد)
- **Handshake** = key exchange + authentication + session keys
- **Perfect Forward Secrecy** = ECDHE — هر session key متفاوت

## مبحث ۲ — Let's Encrypt + certbot

```bash
apt-get install certbot python3-certbot-nginx

# obtains cert + modifies nginx config automatically
certbot --nginx -d app.example.com

# manual (more control)
certbot certonly --nginx -d app.example.com
```

- cert valid ۹۰ روز — auto-renew با systemd timer
- `certbot renew --dry-run` برای test
- cert files: `/etc/letsencrypt/live/<domain>/fullchain.pem` + `privkey.pem`

## مبحث 3 — nginx TLS config

`src/nginx-tls.conf` — modern config:

```nginx
ssl_protocols TLSv1.2 TLSv1.3;           # TLS1.0/1.1 dead
ssl_prefer_server_ciphers off;           # TLS1.3 always preferred
ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:...;  # AEAD only
ssl_session_timeout 1d;
ssl_session_cache shared:SSL:10m;
ssl_session_tickets off;                  # forward secrecy
ssl_stapling on;                          # OCSP stapling
ssl_stapling_verify on;
resolver 8.8.8.8 valid=300s;
add_header Strict-Transport-Security "max-age=300" always;
```

## مبحث ۴ — HTTP→HTTPS redirect

```nginx
server {
    listen 80;
    server_name app.example.com;
    return 301 https://$host$request_uri;
}
```

certbot `--nginx` این را auto-add می‌کند.

## مبحث ۵ — HSTS

`Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`

- `max-age=300` برای start (کم — اگر مشکل پیش آمد برگردید)
- بعد از اطمینان → `max-age=31536000` (1 year)
- `preload` = browser hardcode HTTPS — فقط وقتی مطمئن هستید

## مبحث ۶ — verify

```bash
openssl s_client -connect app.example.com:443 -tls1_2 </dev/null 2>/dev/null | openssl x509 -noout -dates
openssl s_client -connect app.example.com:443 -tls1_3 </dev/null 2>/dev/null | grep Protocol
echo | openssl s_client -connect app.example.com:443 2>/dev/null | grep -E 'Verify|issuer'
ssllabs.com/ssltest → grade A+
```

## کد
- `src/nginx-tls.conf` — production TLS config
- `src/tls_check.py` + tests — audit tool (۲ تست پاس، ۹ checks)
- `src/certbot-lab.sh` — certbot workflow در ef-vm (با self-signed برای test)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| cert renewal fail | nginx config تغییر کرده | `certbot --nginx` دوباره یا `certbot renew` |
| mixed content | HTTP resources در HTTPS page | همهٔ assets را HTTPS کنید |
| TLS handshake fail | cipher mismatch | `openssl s_client -cipher` تست |
| HSTS lockout | max-age زیاد + cert مشکل | با max-age=300 شروع کنید |
| OCSP stapling fail | resolver unreachable | `resolver` directive را چک کنید |
| cert برای subdomain نیست | cert فقط root domain | `-d app.example.com -d www.example.com` |
| `ssl_session_tickets on` | forward secrecy compromised | `off` برای security |

## بهترین Practices
- TLSv1.2 + TLSv1.3 فقط — هرگز TLSv1.0/1.1
- ECDHE ciphers — perfect forward secrecy
- `ssl_session_tickets off` — recommended برای security
- HSTS با max-age تدریجی
- OCSP stapling برای privacy + speed
- certbot auto-renew + monitoring برای fail
- SSL Labs grade A+ هدف

## جمع‌بندی

TLS/certbot را پوشش دادید — HTTPS secure برای production.

**جلسهٔ بعدی:** session-28 — monitoring basics: Prometheus + Grafana

## لینک‌های مرتبط
- `06-web-cyber-security/session-159` — TLS در security context
- `07-seo-web-performance` — HTTPS برای SEO ranking
