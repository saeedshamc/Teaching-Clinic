# پاسخ تمرین‌ها — جلسه ۲۷

## آسان
۱. چند promise را parallel اجرا می‌کند و همه را await.
۲. sequential = پشت سر هم (کندتر)؛ parallel = همزمان (سریع‌تر).

## متوسط
۳. deduplication — اگر fn با همان args چند بار در یک request صدا زده شود، فقط یک بار اجرا می‌شود.
۴. `const user = await getUser(1); const [posts, comments] = await Promise.all([getPosts(user.id), getComments(user.id)]);`

## سخت
۵. وقتی بعضی fetchها ممکن است fail شوند ولی بقیه باید succeed — نتایج مستقل.
۶. چون در Server Component error به error.tsx boundary می‌رود — نیازی به try/catch برای UI نیست، فقط برای logging.
