# پاسخ تمرین‌ها — جلسه ۹۵

## آسان
۱. Cross-Site Scripting — inject script در page.
۲. browser را در برابر حملات محافظت می‌کنند.

## متوسط
۳. `script-src 'self' 'unsafe-inline'` — Next.js نیاز دارد.
۴. `Strict-Transport-Security: max-age=31536000`.

## سخت
۵. nonce در middleware + `script-src 'nonce-...'`.
۶. `/.well-known/security.txt` با contact و policy.
