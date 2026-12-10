# پاسخ تمرین‌ها — جلسه ۳۷

## آسان
۱. Origin header check — action از domain دیگر reject می‌شود.
۲. چون input از client می‌آید — ممکن است malicious باشد.

## متوسط
۳. `const session = await auth(); if (!session) return { error: "Unauthorized" };`
۴. `isRateLimited(\`login:${ip}\`, 5)` قبل از password check.

## سخت
۵. `experimental.serverActions.allowedOrigins: ["app.com", "*.app.com"]`.
۶. `console.log({ user, action, timestamp, ip })` یا به DB بنویسید.
