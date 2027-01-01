# جلسهٔ ۵ — HTTP/2 و HTTP/3 (QUIC)

## اهداف

- تفاوت HTTP/1.1 ↔ HTTP/2 ↔ HTTP/3 را بفهمید.
- multiplexing، header compression (HPACK)، stream priority.
- QUIC: UDP-based، 0-RTT، connection migration.
- فعال‌سازی HTTP/2 در nginx با TLS (h2 فقط روی HTTPS).

## پیش‌نیاز

جلسهٔ ۴

## مدت

۲ ساعت

## تئوری

### چرا HTTP/2

HTTP/1.1: یک request در هر لحظه روی یک connection → **head-of-line blocking**. برای N resource باید N connection یا serialize.

HTTP/2 روی **یک TCP connection**:
- **Multiplexing** — streamهای متعدد هم‌زمان
- **HPACK** — header compression
- **Server push** (deprecate شد — 제거 از مرورگرها)
- **Stream priority**

### چرا HTTP/3

HTTP/2 روی TCP است → packet loss = کل connection متوقف می‌شود (TCP HOL blocking). HTTP/3 روی **QUIC (UDP)**:
- stream-level independence — loss یک stream بقیه را نمی‌گیرد
- **0-RTT** — resume session بدون handshake کامل
- **Connection migration** — WiFi→cellular بدون قطع
- TLS 1.3 داخلی QUIC است

### فعال‌سازی در nginx

```nginx
server {
    listen 443 ssl;
    http2 on;              # nginx ≥1.25.1 — قدیمی: listen 443 ssl http2
    ssl_certificate     /etc/nginx/certs/lab.crt;
    ssl_certificate_key /etc/nginx/certs/lab.key;
}
```

نکته: HTTP/2 **فقط روی TLS** کار می‌کند (مرورگرها h2c را قبول نمی‌کنند).

## لاب

`src/lab/` — nginx با self-signed cert + http2، و یک tester container (`curlimages/curl` که از HTTP/2 پشتیبانی می‌کند چون curl ویندوز Schannel ندارد).

```bash
cd src/lab && ./test.sh
```

verify: `curl --http2` → `HTTP/2 200`، `openssl s_client -alpn h2` → ALPN=h2.

HTTP/3: در nginx stable image نیست (نیاز به build با quiche) — در README کانفیگ آمده ولی **unverified** علامت خورده.

## اشتباهات رایج

- ❌ `listen 443 ssl http2` روی nginx قدیمی → directive ناشناخته در نسخه‌های جدید.
- ❌ انتظار HTTP/2 روی HTTP plain → فقط TLS.
- ❌ فرض اینکه HTTP/3 در همهٔ nginxها هست → نیاز به build خاص.

## Production checklist

- [ ] `http2 on;` در server block
- [ ] TLS 1.2+ و cipher مناسب
- [ ] certificate با SAN درست
- [ ] HTTP/3 در نظر گرفته شود برای edge عمومی

## جمع‌بندی

- HTTP/2 = multiplexing روی TCP+TLS.
- HTTP/3 = همان مدل روی QUIC/UDP — سریع‌تر در loss.
- nginx: `http2 on;` — فقط HTTPS.

## جلسهٔ بعد

جلسهٔ ۶ — TCP، portها، socketها و keep-alive.

## لینک‌ها

- جلسهٔ ۴ — http-protocol-deep
- جلسهٔ ۶ — tcp-ports-sockets-keepalive
