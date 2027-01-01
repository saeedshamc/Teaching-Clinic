# پروژهٔ جلسهٔ ۱۲ — Concurrency Benchmark

با `oha` یا `wrk` (در container) به سه endpoint بزنید:
- nginx static
- nginx proxy به backend کند
- backend Python ساده

گزارش: RPS، p50/p99 latency، و توضیح کجا bottleneck است.

## راه‌حل

از `src/models-lab.js` به‌عنوان پایه استفاده کنید و ابزار واقعی load test را در container اجرا کنید.
