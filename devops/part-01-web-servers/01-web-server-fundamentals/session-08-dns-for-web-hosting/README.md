# جلسهٔ ۸ — DNS برای وب‌هاستینگ

## اهداف

- رکوردهای A، AAAA، CNAME، MX، TXT، SRV، CAA.
- TTL و propagation.
- زنجیرهٔ resolution: stub resolver → recursive → authoritative.
- DNS در وب‌هاستینگ: A record برای سایت، CNAME برای www/CDN، TXT برای verification و SPF.
- troubleshooting با dig/nslookup.

## پیش‌نیاز

جلسهٔ ۴، ۶

## مدت

۲ ساعت

## تئوری

### انواع رکورد پرکاربرد

| Type | مثال | کاربرد |
|---|---|---|
| A | `app.example.com → 203.0.113.10` | IPv4 وب‌سرور |
| AAAA | `app.example.com → 2001:db8::1` | IPv6 |
| CNAME | `www.example.com → example.com` | alias؛ نمی‌تواند در apex باشد |
| MX | `example.com → mail.example.com` | ایمیل |
| TXT | `example.com → "v=spf1 ..."` | SPF، verification، DKIM |
| SRV | `_sip._tcp...` | service discovery |
| CAA | `example.com → 0 issue "letsencrypt.org"` | چه CAای می‌تواند cert بدهد |
| NS | `example.com → ns1.provider.com` | delegation |

### زنجیرهٔ resolution

```
app → stub resolver (/etc/resolv.conf یا 8.8.8.8)
    → recursive resolver (ISP/Google/Cloudflare)
    → root servers → TLD (.com) → authoritative (ns1.example.com)
    → پاسخ + TTL cache در هر لایه
```

### TTL

مدت اعتبار cache. TTL پایین = تغییر سریع ولی query بیشتر. TTL بالا = بار کمتر ولی تغییر کند.

### CNAME در apex ممنوع

`example.com` نمی‌تواند CNAME باشد (RFC — MX/TXT هم باید در همان نام باشند). راه‌حل: ALIAS/ANAME در provider یا A record مستقیم.

### DNS + TLS

- ACME HTTP-01: Let's Encrypt به `http://domain/.well-known/acme-challenge/` می‌زند → DNS باید درست resolve شود.
- CAA record می‌تواند issuance را محدود کند.

## لاب

`src/dns-lab.js` — با Node `dns` روی دامنه‌های واقعی:
- A/AAAA برای `example.com`
- CNAME زنجیره
- MX/TXT/SPF
- TTL observation (دو query پشت‌سرهم)
- `docker-compose` با `extra_hosts` برای شبیه‌سازی DNS محلی

```bash
cd src && node dns-lab.js
```

## اشتباهات رایج

- ❌ CNAME در apex domain → `CNAME and other data` conflict.
- ❌ TTL بالای 24h برای سرویسی که می‌خواهید جابه‌جا کنید.
- ❌ `www` را فراموش کنید — کاربر `example.com` می‌زند نه `www`.
- ❌ IPv6 AAAA بدون تست dual-stack → بعضی clientها timeout.

## Production checklist

- [ ] A + AAAA برای همهٔ hostها
- [ ] www → apex یا بالعکس (یکی redirect کند)
- [ ] SPF/DKIM/DMARC TXT records
- [ ] TTL معقول (300–3600 برای سرویس فعال)
- [ ] CAA برای محدود کردن CA
- [ ] DNSSEC اگر provider پشتیبانی می‌کند

## جمع‌بندی

- DNS یعنی نام → IP؛ web server به hostname گوش می‌دهد ولی به IP وصل می‌شود.
- TTL و propagation را بفهمید — «چرا تغییرم اعمال نمی‌شود؟»

## جلسهٔ بعد

جلسهٔ ۹ — پراکسی‌ها: forward/reverse/load balancer/CDN.

## لینک‌ها

- جلسهٔ ۵ — http2-http3-quic
- جلسهٔ ۹ — proxies-and-load-balancing
- جلسهٔ ۲۲ — nginx-virtual-hosts (SNI + server_name)
