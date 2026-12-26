# راه‌حل‌ها — جلسهٔ ۱۵۳

۱. version counter per user → increment on revoke all.
۲. SCAN pattern → batch delete → report count.
۳. track refresh usage → same token twice → alert + revoke.
۴. GET /introspect → return active/sub/exp/client_id.
۵. pub/sub for revocation events → sync across instances.
۶. track IP/UA changes → flag anomalies.
