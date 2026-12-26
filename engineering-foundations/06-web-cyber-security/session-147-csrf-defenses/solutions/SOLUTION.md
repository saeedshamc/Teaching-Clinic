# راه‌حل‌ها — جلسهٔ ۱۴۷

۱. generate new token → invalidate old → return new.
۲. path whitelist → skip check for those paths.
۳. Redis SET token → GET validate → TTL expiry.
۴. parse Set-Cookie → check SameSite/Secure/HttpOnly.
۵. simulate evil form → verify token blocks it.
۶. token = HMAC(tenant_id + session_id + timestamp).
