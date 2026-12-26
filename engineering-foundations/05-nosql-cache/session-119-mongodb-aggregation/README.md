# جلسهٔ ۱۱۹ — MongoDB Aggregation Pipeline

## اهداف یادگیری
- Aggregation pipeline concept
- $match, $group, $project, $sort, $limit
- $lookup (join)
- $unwind
- $dateToString برای time grouping
- Real-world analytics queries

## پیش‌نیازها
- session-116 (CRUD)، 118 (indexes)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Pipeline Concept

```
Documents → [$match] → [$group] → [$sort] → [$limit] → Results
              filter    aggregate   order    paginate
```

هر stage خروجی stage قبل را پردازش می‌کند — مثل SQL `WHERE → GROUP BY → ORDER BY → LIMIT`.

## مبحث ۲ — Key Stages

| Stage | SQL Equivalent | Use |
|---|---|---|
| `$match` | WHERE | filter documents |
| `$group` | GROUP BY | aggregate |
| `$project` | SELECT | reshape fields |
| `$sort` | ORDER BY | sort |
| `$limit`/`$skip` | LIMIT/OFFSET | pagination |
| `$lookup` | JOIN | cross-collection |
| `$unwind` | — | flatten arrays |
| `$dateToString` | DATE_FORMAT | time grouping |

## مبحث ۳ — کد

`src/aggregation.py` — 6 real-world pipelines:

- `count_by_status()` — `$group` + `$sum`
- `total_revenue_by_doctor()` — `$match` + `$group` + `$sum`
- `avg_fee_by_status()` — `$avg` + `$max`
- `daily_appointments()` — `$dateToString` + `$group`
- `top_patients()` — `$group` + `$sort` + `$limit`
- `pipeline_lookup()` — `$lookup` + `$unwind` + `$project` (join)

`src/test_aggregation.py` — ۶ تست.

## مبحث ۴ — Common Patterns

```python
# Count by field
{"$group": {"_id": "$status", "count": {"$sum": 1}}}

# Sum with filter
{"$match": {"status": "completed"}},
{"$group": {"_id": "$doctor", "total": {"$sum": "$fee"}}}

# Top N
group → sort → limit

# Time series
group by $dateToString → sort by date
```

## کد
- 6 pipelines + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Slow aggregation | no index on $match | index match fields |
| Memory limit | large intermediate | allowDiskUse=True |
| Wrong join | $lookup without index | index foreignField |
| Unbounded result | no $limit | always limit |

## بهترین Practices
- [ ] $match first (uses indexes)
- [ ] $project early (reduce data)
- [ ] $limit for large results
- [ ] index lookup fields
- [ ] `allowDiskUse` برای heavy aggregations
- [ ] pre-aggregate برای dashboards (materialized views)

## جمع‌بندی

Aggregation pipeline را پیاده کردید.

**جلسهٔ بعدی:** session-120 — MongoDB Transactions & Replica Sets

## لینک‌های مرتبط
- session-118 — indexes
- session-120 — transactions
- session-121 — performance
- MongoDB aggregation docs
