# راه‌حل‌ها — جلسهٔ ۱۵۱

۱. update expires → sliding window.
۲. parse Set-Cookie → extract attributes.
۳. Redis SET token:blacklist → check on verify.
۴. access (short) + refresh (long) → rotate on use.
۵. export/import sessions → migrate store.
۶. hash IP+UA → include in token → verify match.
