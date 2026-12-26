# راه‌حل‌ها — جلسهٔ ۷۲

۱. trace: queue FIFO — nodeها level-by-level.
۲. distances: dist[parent]+1 برای هر node جدید.
۳. grid BFS: ۴ جهت، seen set برای (r,c).
۴. levels: هر iteration از queue یک level کامل.
۵. multi-source: همهٔ startها را initial queue کنید — dist از نزدیک‌ترین source.
۶. word_ladder: هر word → neighbors که یک حرف فرق دارند → BFS تا target.
