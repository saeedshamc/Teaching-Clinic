# جلسهٔ ۱۲۱ — MongoDB Performance & Backups

## اهداف یادگیری
- Query performance analysis
- Covered queries
- Index optimization
- mongodump/mongorestore
- Backup strategies (full, incremental, snapshot)
- Backup schedule best practices

## پیش‌نیازها
- session-118 (indexes)، 119 (aggregation)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Performance Analysis

```python
# Profile query
start = time.time()
for _ in range(100):
    list(coll.find(query).limit(10))
avg_ms = (time.time() - start) / 100 * 1000

# Check if index used
coll.find(query).explain()["queryPlanner"]["winningPlan"]
```

## مبحث ۲ — Covered Queries

وقتی query فقط index fields را می‌خواهد → index-only scan (بدون document fetch):

```python
# Index: (email, name)
db.users.find({"email": "x"}, {"name": 1, "_id": 0})  # covered!
```

## مبحث ۳ — Backup Strategies

| Method | Use | Frequency |
|---|---|---|
| `mongodump` | logical backup | daily |
| Filesystem snapshot | replica set | daily |
| Oplog incremental | point-in-time | continuous |
| Cloud snapshots | managed (Atlas) | per provider |

## مبحث ۴ — کد

`src/performance.py`:

- `QueryAnalyzer` — profile queries, find slow, index recommendations
- `covered_query_demo()` — index-only query example
- `BackupManager` — mongodump/mongorestore commands, snapshot, oplog, schedule

`src/test_performance.py` — ۷ تست.

## مبحث ۵ — Backup Schedule

```
Full backup:     daily at 2AM (mongodump یا snapshot)
Incremental:     every 15 min (oplog)
Retention:       30 days daily, 12 months monthly
Test restore:    monthly (verify backups work!)
Offsite copy:    S3/GCS/another region
```

## کد
- Performance analysis + backup strategies + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Slow queries | missing indexes | session-118 |
| Backup too large | full dump daily | incremental + compression |
| No restore test | backup never verified | monthly test restore |
| Single point | backup on same server | offsite copy |

## بهترین Practices
- [ ] profile slow queries
- [ ] covered queries برای hot paths
- [ ] daily full + frequent incremental
- [ ] test restore monthly
- [ ] offsite backup copy
- [ ] monitor backup job success
- [ ] document RPO/RTO requirements

## جمع‌بندی

MongoDB performance و backups را یاد گرفتید — MongoDB series کامل شد.

**جلسهٔ بعدی:** session-122 — Redis Data Types (شروع Redis series)

## لینک‌های مرتبط
- session-118 — indexes
- session-120 — replica sets
- session-130 — Redis persistence
- MongoDB production checklist
