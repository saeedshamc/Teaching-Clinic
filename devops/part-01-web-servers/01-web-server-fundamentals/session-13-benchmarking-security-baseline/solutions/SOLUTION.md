# راه‌حل تمرین‌های جلسهٔ ۱۳

## ۱. ابزارها
- wrk: سریع‌ترین برای HTTP benchmarking ساده
- hey: ساده، output تمیز، CI-friendly
- ab: قدیمی، builtin Apache
- k6: scenario-based با JS — برای complex tests و thresholds

## ۲. p99
mean latency یک request خیلی کند را پنهان می‌کند — اگر ۱٪ requestها ۵ ثانیه طول بکشند mean هنوز خوب به‌نظر می‌رسد. p99 واقعیت tail latency را نشان می‌دهد.

## ۳. عوامل
- keep-alive خاموش → handshake overhead → RPS پایین جعلی
- caching ناخواسته → latency صفر برای static
- DNS در حلقه → resolver overhead

## ۴. baseline check
`server_tokens off`، `autoindex off`، security headers و `error_page` چک می‌شوند — نبود هرکدام fail است.

## ۵. k6 scenario
```js
import http from 'k6/http';
export const options = { stages: [{ duration: '30s', target: 100 }] };
export default function () {
  if (Math.random() < 0.7) http.get('http://web/');
  else http.get('http://web/api');
}
```
