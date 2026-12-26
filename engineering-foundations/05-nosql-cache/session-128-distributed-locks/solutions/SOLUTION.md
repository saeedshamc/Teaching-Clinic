# راه‌حل‌ها — جلسهٔ ۱۲۸

۱. extend بدون blocking → return bool.
۲. sorted lock names → acquire in order → deadlock prevention.
۳. before write → check token vs current.
۴. counters dict → acquire_count, timeout_count.
۵. SET NX on 3 nodes → majority → lock.
۶. Redis list as queue → BLPOP for next in line.
