# راه‌حل‌ها — جلسهٔ ۱۵۰

۱. hash(password + pepper) → verify with pepper.
۲. parse requirements → check for bcrypt/argon2 versions.
۳. verify old hash → if valid → rehash new → update DB.
۴. SHA1 prefix → HIBP API → check suffix count.
۵. time hash operations → report ops/sec per KDF.
۶. track login attempts per account → detect stuffing patterns.
