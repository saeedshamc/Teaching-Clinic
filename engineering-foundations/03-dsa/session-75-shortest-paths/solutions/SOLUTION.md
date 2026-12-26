# راه‌حل‌ها — جلسهٔ ۷۵

۱. trace: dist به‌روز با min، pq برای smallest dist.
۲. negative edge: Bellman-Ford کار می‌کند، Dijkstra نه.
۳. unreachable: dist=∞ → path=None.
۴. Floyd-Warshall: dist matrix کامل.
۵. dedupe edges یا min weight در adjacency.
۶. negative cycle: بعد از V-1 relaxation، یک relax دیگر → اگر تغییر کرد cycle.
