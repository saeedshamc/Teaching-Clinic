# راه‌حل‌ها — جلسهٔ ۱۳۱

۱. remove → detach replicas → rebalance slots.
۲. crcmod یا pure Python CRC16 → 16384 slots.
۳. majority vote → promote best replica.
۴. track offset diff → alert threshold.
۵. MIGRATE slots → update config → verify.
۶. SCAN both → diff keys → report.
