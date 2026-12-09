# پاسخ‌ها
## آسان
1. `tags` field در note object + index
2. `store.index("byDate").openCursor()` برای iterate
## متوسط
3. `store.openCursor()` با `cursor.continue()`
4. `db.transaction("notes","readwrite")` برای چند operation
## سخت
5. IPC برای sync data بین main و IndexedDB
6. Service Worker + background sync
