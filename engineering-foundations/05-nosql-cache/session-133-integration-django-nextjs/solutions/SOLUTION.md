# راه‌حل‌ها — جلسهٔ ۱۳۳

۱. scan_iter + delete pattern → bulk invalidate.
۲. del + exists commands → simple wrappers.
۳. on startup → fetch top queries → warm cache.
۴. track hits/misses → Prometheus metrics.
۵. check each layer → fallback chain.
۶. compare cached vs fresh → report drift.
