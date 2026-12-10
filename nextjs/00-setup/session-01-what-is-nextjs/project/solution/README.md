# پروژه — مقایسهٔ CSR و SSR (پاسخ)

کد کامل در `src/` همین جلسه موجود است:
- `app/page.tsx` → Server Component با زمان سرور
- `app/csr-demo.tsx` → Client Component با شمارنده
- `app/layout.tsx` → root layout

برای دیدن تفاوت: `curl localhost:3000 | grep "Generated at"` — زمان سرور در HTML هست؛ مقدار `count` فقط بعد از hydration تغییر می‌کند.
