# راه‌حل‌ها — جلسهٔ ۱۳۰

۱. maxmemory + policy checks → issues.
۲. track rewrite point → recover from there.
۳. size > threshold → schedule rewrite.
۴. changes/sec → adaptive save interval.
۵. promote replica → replay AOF → check consistency.
۶. parse RDB header → verify checksum.
