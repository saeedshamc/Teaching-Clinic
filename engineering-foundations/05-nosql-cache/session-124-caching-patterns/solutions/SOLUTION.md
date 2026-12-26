# راه‌حل‌ها — جلسهٔ ۱۲۴

۱. delete → db.data.pop + cache.delete.
۲. timer thread → flush every N seconds.
۳. lock per key → only one DB fetch.
۴. cache `__null__` sentinel → return None fast.
۵. background refresh قبل از TTL expiry.
۶. batch prefetch hot keys.
