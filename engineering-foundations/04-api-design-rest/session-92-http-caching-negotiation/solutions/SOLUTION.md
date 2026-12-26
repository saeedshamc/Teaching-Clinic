# راه‌حل‌ها — جلسهٔ ۹۲

۱. ETag match → 304 Not Modified.
۲. no-store → هیچ cache.
۳. XML response با proper Content-Type.
۴. Last-Modified → 304 اگر unchanged.
۵. ETag = hash of content + timestamp.
۶. Vary header → cache per Accept value.
