# راه‌حل‌ها — جلسهٔ ۱۲۹

۱. SCAN + filter by user_id → list.
۲. EXISTS key → bool.
۳. store created_at + max_age → check on get.
۴. Fernet encrypt → decrypt on get.
۵. try Redis → except → DB fallback.
۶. INCR counter per user → evict oldest if > N.
