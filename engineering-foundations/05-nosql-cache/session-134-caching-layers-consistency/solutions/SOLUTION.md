# راه‌حل‌ها — جلسهٔ ۱۳۴

۱. prefetch(key) → fetch + populate all layers.
۲. refresh(key) → delete all + refetch.
۳. batch fetch → populate cache in parallel.
۴. track hits per layer → report breakdown.
۵. lock per key → only one fetch → others wait.
۶. compare layer values → flag mismatches.
