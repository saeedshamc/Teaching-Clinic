# پاسخ تمرین‌ها — جلسه ۳۶

## آسان
۱. `page`, `limit` (یا `offset`).
۲. PUT = full replacement؛ PATCH = partial update.

## متوسط
۳. `searchParams.get("status")` → `where: { status }` در query.
۴. `{ error: { message, code, status } }` JSON.

## سخت
۵. در middleware: `const count = rateLimit(ip); if (count > 100) return 429`.
۶. `app/(v1)/api/posts/route.ts` و `app/(v2)/api/posts/route.ts` با route groups.
