# جلسهٔ ۱۳ — Benchmarking و Security Baseline

## اهداف

- ابزارهای load test: wrk، hey، ab، k6 — و کدام برای چه.
- خواندن خروجی: RPS، latency (avg/p50/p99)، throughput.
- Factors که نتیجه را خراب می‌کنند (keep-alive، caching، DNS).
- Security baseline مشترک برای همهٔ web serverها.

## پیش‌نیاز

همهٔ جلسات فاز ۱

## مدت

۲ ساعت

## تئوری

### ابزارها

| ابزار | زبان | |
|---|---|---|
| `wrk` | C + Lua | سریع‌ترین، ساده، برای HTTP benchmarking |
| `hey` | Go | ساده، output تمیز، مناسب CI |
| `ab` | C | قدیمی، در Apache builtin |
| `k6` | Go/JS | scenario-based، metrics غنی، مناسب complex tests |

### خواندن نتیجه

```
wrk output:
  Requests/sec:  45231.12
  Latency:       2.21 ms (mean)
  Lat 99%:       8.4 ms
```

- **RPS/req/s**: throughput — مهم‌ترین عدد.
- **mean latency**: متوسط — گمراه‌کننده اگر tail بد باشد.
- **p99**: ۹۹٪ requestها زیر این latency — برای SLA مهم است.
- **transfer/sec**: bandwidth.

### عوامل مخرب تست

- ❌ بدون keep-alive → هر request TCP handshake جدید → عدد غیرواقعی پایین.
- ❌ caching ناخواسته → static file cache latency را صفر می‌کند.
- ❌ DNS resolution در حلقه → overhead resolver.
- ❌ client bottleneck → خود ابزار saturate شود نه server.

### Security baseline (مشترک)

حداقل برای هر web server:
- [ ] `server_tokens off` / `ServerTokens Prod` → version leak ندهد
- [ ] `autoindex off`
- [ ] TLS 1.2+، cipher مدرن، HSTS
- [ ] security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy
- [ ] directory listing خاموش
- [ ] file permissions محدود (`.env`, `.git` accessible نباشند)
- [ ] default server → 444 یا maintenance
- [ ] admin panels (status, manager) فقط localhost
- [ ] error pages بدون stack trace/version
- [ ] least privilege user برای service

## لاب

`src/lab/` — nginx static + benchmark + baseline check:
- `benchmark.sh` با `hey` یا `wrk` در container → RPS/latency واقعی
- `baseline-check.sh` کانفیگ را برای directiveهای امنیتی چک می‌کند
- مقایسه: default nginx vs hardened nginx

```bash
cd src/lab && docker compose up -d && ./benchmark.sh && ./baseline-check.sh
```

## اشتباهات رایج

- ❌ benchmark روی internet → latency شبکه را می‌سنجید نه server.
- ❌ مقایسهٔ RPS بدون ذکر تنظیمات (worker_processes, caching).
- ❌ اعتماد به mean latency بدون p99.
- ❌ security baseline را فقط «بعداً» اعمال کنید.

## Production checklist

- [ ] benchmark baseline قبل از هر تغییر ثبت شود
- [ ] p99 latency زیر آستانهٔ SLA
- [ ] security baseline در CI چک شود (config lint)
- [ ] version header خاموش
- [ ] error pages generic

## جمع‌بندی

- Benchmark = عدد واقعی، نه حدس. p99 > mean برای تصمیم.
- Security baseline قبل از expose به internet.

## ✅ پایان فاز ۱ — Module 01 کامل شد

## لینک‌ها

- جلسهٔ ۱۰ — concurrency-models (چرا event loop سریع است)
- جلسهٔ ۱۱ — static-vs-dynamic-serving
- فاز ۲: 02-nginx (شروع Nginx عمیق)
