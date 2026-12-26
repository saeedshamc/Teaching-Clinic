# تمرین‌ها — جلسهٔ ۱۳۰

## آسان
1. `validate_redis_config` را برای `maxmemory` و `maxmemory-policy` هم چک کنید.
2. `PersistenceSimulator` را برای `recover_mixed_incremental` (AOF rewrite simulation) هم اضافه کنید.

## متوسط
3. `AOFRewritePlanner` بسازید — محاسبه کنید چه زمانی rewrite لازم است.
4. `RDBSnapshotScheduler` برای optimal save intervals پیاده کنید.

## سخت
5. `FailoverSimulator` بسازید — simulate master→replica failover با persistence.
6. `BackupValidator` برای verify integrity فایل‌های RDB/AOF بنویسید.
