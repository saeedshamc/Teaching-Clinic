# جلسهٔ ۶ — TCP، پورت‌ها، سوکت‌ها و Keep-Alive

## اهداف

- TCP handshake (SYN/SYN-ACK/ACK) و چرا TCP است نه UDP.
- Portها و socketها — `0.0.0.0:80` یعنی چه.
- keep-alive در سطح TCP و HTTP.
- Reading `/proc/net/tcp` و `ss` برای دیدن connectionها.

## پیش‌نیاز

جلسهٔ ۴، ۵

## مدت

۲ ساعت

## تئوری

### TCP handshake

```
Client                          Server
  |--- SYN seq=x --------------->|
  |<-- SYN-ACK seq=y ack=x+1 ----|
  |--- ACK ack=y+1 -------------->|   ← established
  |====== data flows ===========|
```

۳-way handshake = 1 RTT قبل از data. TLS handshake بعداً روی همین connection.

### Port و socket

- `listen 80` = TCP socket روی port ۸۰.
- `0.0.0.0:80` = همهٔ interfaceها؛ `127.0.0.1:80` = فقط loopback.
- Docker `-p 8080:80` = docker-proxy NAT: host:8080 → container:80.

### Keep-alive دو لایه

1. **TCP level** — connection باز می‌ماند تا idle timeout.
2. **HTTP level** — `Connection: keep-alive` (پیش‌فرض HTTP/1.1) → چند request روی یک TCP connection.

nginx `keepalive_timeout 65` = حداکثر ۶۵ ثانیه idle قبل از بستن.

### دیدن connectionها

```bash
ss -tn state established '( dport = :80 )'   #80 حرف می‌زند
cat /proc/net/tcp                            # raw socket table
netstat -an | grep :80
```

## لاب

`src/lab/` — nginx + `nicolaka/netshoot` (ابزارهای شبکه) — تست:
- TCP handshake با `nc -vz`
- دو curl request روی یک connection (`curl URL1 URL2` → یک handshake)
- `ss` داخل container برای دیدن established connections
- keep-alive timeout demo

```bash
cd src/lab && ./test.sh
```

## اشتباهات رایج

- ❌ فرض UDP برای HTTP → TCP (HTTP/3 استثنا — QUIC روی UDP).
- ❌ `keepalive_timeout 0` → connectionها برای همیشه باز — resource leak.
- ❌ نداشتن upstream keepalive → TCP handshake به backend برای هر request.

## Production checklist

- [ ] portها حداقلی هستند (فقط 80/443 public)
- [ ] keep-alive timeout معقول (۵۰–۷۵s)
- [ ] upstream keepalive فعال برای backend
- [ ] firewall فقط portهای لازم

## جمع‌بندی

- TCP = reliable ordered stream — basis وب.
- socket = IP:port pair — endpoint ارتباط.
- keep-alive = reuse connection — کاهش handshake overhead.

## جلسهٔ بعد

جلسهٔ ۷ — TLS و PKI.

## لینک‌ها

- جلسهٔ ۴ — http-protocol-deep
- جلسهٔ ۵ — http2-http3-quic
- جلسهٔ ۷ — tls-pki-certificates
