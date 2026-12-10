# پاسخ تمرین‌ها — جلسه ۸۳

## آسان
۱. محتوا در CMS، frontend در Next.js — جداسازی concerns.
۲. Server-Sent Events — one-way real-time از server به client.

## متوسط
۳. `pusher-js` در client + `pusher` در server.
۴. `fetch` با `next: { revalidate: 60, tags: ["cms"] }`.

## سخت
۵. Socket.io نیاز به custom server دارد — Next.js API محدودیت دارد.
۶. Route Handler که `revalidateTag("cms")` را صدا می‌زند.
