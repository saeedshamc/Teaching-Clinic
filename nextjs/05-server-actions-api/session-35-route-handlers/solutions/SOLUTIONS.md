# پاسخ تمرین‌ها — جلسه ۳۵

## آسان
۱. در `app/` — هر `route.ts` یک endpoint است.
۲. GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS.

## متوسط
۳. `request.json()` + validation قبل از create.
۴. `{ params }: { params: Promise<{ id: string }> }` — `await params`.

## سخت
۵. وقتی external clients (mobile app, third-party) نیاز به REST API دارند یا webhooks.
۶. در-memory Map با timestamp — `if (count > limit) return 429`.
