# راه‌حل‌ها — جلسهٔ ۱۲۲

۱. separate hash keys با prefix.
۲. blpop با timeout=1 → returns None on timeout.
۳. `zrangebyscore("leaderboard", 100, 200)`.
۴. spop → random remove, srandmember → random get.
۵. consumer group: xgroup_create, xreadgroup.
۶. geoadd + georadius برای nearby search.
