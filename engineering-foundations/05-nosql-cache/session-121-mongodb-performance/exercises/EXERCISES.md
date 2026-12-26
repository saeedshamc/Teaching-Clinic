# تمرین‌ها — جلسهٔ ۱۲۱

## آسان
1. `QueryAnalyzer` را برای `$regex` queries هم profile کنید — known slow.
2. `backup_schedule` را برای weekly/monthly retention هم extend کنید.

## متوسط
3. `covered_query_demo` را برای compound index هم تست کنید — `(status, email)`.
4. `BackupManager` را برای compressed dumps اضافه کنید — `--gzip`.

## سخت
5. `restore_test()` پیاده کنید — verify backup integrity.
6. `point_in_time_restore()` برای oplog-based recovery طراحی کنید.
