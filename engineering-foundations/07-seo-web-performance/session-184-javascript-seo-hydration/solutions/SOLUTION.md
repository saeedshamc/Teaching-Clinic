# راه‌حل‌ها — جلسهٔ ۱۸۴

۱. regex match user-agent against bot patterns → return boolean.
۲. store prerendered HTML with TTL → serve from cache → refresh on expiry.
۳. compare server/client render → log mismatches → generate report.
۴. middleware → detect bot → rewrite to prerendered → users get CSR.
۵. query GSC API → check indexed pages → report coverage.
۶. orchestrate: detect bot → render → cache → serve → invalidate on update.
