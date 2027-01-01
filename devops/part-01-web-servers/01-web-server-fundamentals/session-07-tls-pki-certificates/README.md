# جلسهٔ ۷ — TLS و زیرساخت کلید عمومی (PKI)

## اهداف

- سرتیفیکیت X.509: subject، issuer، validity، SAN، chain.
- handshake TLS 1.3 و نقش هر partie.
- SNI، OCSP stapling، HSTS.
- Let's Encrypt و پروتکل ACME.
- ساخت CA خصوصی + server cert در لاب با openssl.

## پیش‌نیاز

جلسهٔ ۵، ۶

## مدت

۲.۵ ساعت

## تئوری

### سرتیفیکیت X.509

```
Certificate
├── Subject: CN=app.example.com, O=...
├── Issuer:  CN=Lab Root CA          ← چه کسی امضا کرد
├── Validity: notBefore → notAfter
├── SubjectAltName (SAN): DNS:app.example.com, DNS:www...
├── Public Key
└── Signature (با private key issuer)
```

### زنجیره (chain)

```
Root CA (self-signed، در trust store)
  └── Intermediate CA (اختیاری — لایهٔ امنیتی)
        └── Server cert (app.example.com)
```

Client باید cert + chain را ببیند تا به roottrusted trust کند. `fullchain.pem` = server cert + intermediates به هم چسبیده.

### TLS handshake (1.3 خلاصه)

```
ClientHello (cipher suites, ALPN, key share) →
ServerHello + Certificate + CertVerify + Finished ←
(client cert verify اگر mutual TLS) →
{Application Data} — encrypted با keys derived
```

### SAN vs CN

CN قدیمی است — modern clients فقط **SAN** را می‌خوانند. همیشه SAN بگذارید:
```
subjectAltName=DNS:app.example.com,DNS:www.example.com,IP:127.0.0.1
```

### SNI

Server Name Indication — client در ClientHello می‌گوید برای چه hostnameای cert می‌خواهد. بدون SNI، یک IP یک cert بیشتر نمی‌تواند سرو کند (مشکل virtual host قدیمی).

### OCSP stapling

Server validity cert را خودش از CA استعلام و به client می‌دهد — client بدون رفتن به CA می‌فهمد cert revoke نشده. `ssl_stapling on;` در nginx.

### HSTS

`Strict-Transport-Security: max-age=31536000; includeSubDomains` — browser یاد می‌گیرد فقط HTTPS بزند. فقط روی HTTPS معتبر ست کنید.

### Let's Encrypt / ACME

پروتکل خودکار: client (certbot/acme.sh) با HTTP-01 یا DNS-01 اثبات مالکیت دامنه می‌کند → CA cert می‌دهد → ۹۰ روز validity → auto-renew.

## لاب

`src/pki-lab.sh` — در یک temp dir:
1. Root CA self-signed بسازد
2. Server key + CSR با SAN
3. Server cert را با CA sign کند
4. `openssl verify` chain را چک کند
5. `openssl s_client` با nginx container واقعی verify کند

```bash
cd src && ./pki-lab.sh
```

## اشتباهات رایج

- ❌ فراموش SAN → `certificate name mismatch`.
- ❌ ارسال فقط leaf cert بدون chain → `unable to get local issuer certificate`.
- ❌ cert منقضی → handshake fail بدون پیام واضح.
- ❌ private key در repo → فاجعه.

## Production checklist

- [ ] SAN کامل برای همهٔ domainها
- [ ] chain کامل ارسال می‌شود
- [ ] TLS 1.2+ و cipher مدرن
- [ ] OCSP stapling + HSTS
- [ ] auto-renew (certbot timer)
- [ ] key permissions `600`، owner سرویس

## جمع‌بندی

- cert = public identity + chain to trusted root.
- SAN essential؛ SNI برای multi-domain.
- ACME = automation — Let's Encrypt استاندارد است.

## جلسهٔ بعد

جلسهٔ ۸ — DNS برای وب‌هاستینگ.

## لینک‌ها

- جلسهٔ ۵ — http2-http3-quic
- جلسهٔ ۸ — dns-for-web-hosting
- جلسهٔ ۲۵ — nginx-tls-hardening (پیاده‌سازی عمیق‌تر)
