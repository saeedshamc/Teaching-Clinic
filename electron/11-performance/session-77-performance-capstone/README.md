# جلسه ۷۷ — Capstone: Performance Optimization Suite

## اهداف یادگیری
- ترکیب همهٔ تکنیک‌های performance در یک اپ واقعی
- قبل و بعد از بهینه‌سازی را اندازه‌گیری و مقایسه کنید
- گزارش performance کامل

## پیش‌نیازها
- جلسات ۷۴ تا ۷۶: startup، memory، bundle optimization

## مدت زمان پیشنهادی
۶۰ دقیقه

## پروژه
یک اپ Electron کامل بسازید که:
1. **Startup optimization**: lazy loading، deferred initialization
2. **Memory management**: pooling، cleanup، leak detection
3. **Renderer optimization**: code splitting، virtualization برای لیست بزرگ
4. **Measurement**: benchmark suite که همه را اندازه‌گیری کند

## معیارهای ارزیابی
- Startup time < ۱ ثانیه (با `process.uptime()`)
- Memory < ۱۵۰MB بعد از ۵ دقیقه استفاده
- Bundle < ۵۰۰KB initial
- Benchmark report تولید می‌شود

## کد جلسه
`src/` — اپ کامل با benchmark suite:
- `bench.js` — همهٔ معیارها را اندازه‌گیری می‌کند
- `lazy-modules.js` — الگوی lazy loading
- `renderer/` — Vite + code splitting + virtualization
- گزارش نهایی در console

## جمع‌بندی
این capstone تمام فاز ۷ را جمع می‌کند.
فاز بعدی: بسته‌بندی و توزیع (جلسات ۷۸–۸۵).
