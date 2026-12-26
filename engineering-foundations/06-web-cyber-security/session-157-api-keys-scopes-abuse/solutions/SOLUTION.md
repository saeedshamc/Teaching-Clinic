# راه‌حل‌ها — جلسهٔ ۱۵۷

۱. iterate keys → return id/name/scopes/last_used (no hash/raw).
۲. split scope on `:` → match prefix.
۳. scan keys → if age > threshold → rotate automatically.
۴. aggregate Redis counters → top endpoints + daily counts.
۵. track last IP + hour histogram → flag anomalies.
۶. FastAPI dependency → validate_key → check_scope → inject scopes.
