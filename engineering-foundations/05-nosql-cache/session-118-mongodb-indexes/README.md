# جلسهٔ ۱۱۸ — MongoDB Indexes

## اهداف یادگیری
- چرا indexes مهم‌اند
- Single vs Compound indexes
- ESR rule (Equality, Sort, Range)
- TTL indexes
- Text indexes
- Index tradeoffs

## پیش‌نیازها
- session-117 (schema design)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Index Basics

```python
# Without index: collection scan (slow)
db.patients.find({"email": "ali@test.com"})  # scans all docs

# With index: index lookup (fast)
db.patients.create_index("email")
db.patients.find({"email": "ali@test.com"})  # uses index
```

**Tradeoff:** indexes speed up reads، slow down writes، use disk space.

## مبحث ۲ — Index Types

| Type | Use | Example |
|---|---|---|
| Single field | simple queries | `email` |
| Compound | multi-field queries | `(status, city, age)` |
| TTL | auto-expire | sessions |
| Text | full-text search | name + description |
| Geospatial | location queries | `2dsphere` |
| Hashed | sharding | `_id` hash |

## مبحث ۳ — ESR Rule

**Equality → Sort → Range**

```python
# Query: status=active, sort by age, last_visit > date
# Index: (status, age, last_visit)
db.patients.create_index([("status", 1), ("age", 1), ("last_visit", 1)])
```

## مبحث ۴ — کد

`src/indexes.py`:

- `seed_patients()` — test data
- `create_single_index()` — email unique
- `create_compound_index()` — status+city+age
- `create_ttl_index()` — session expiry
- `create_text_index()` — name+email search
- `esr_recommendation()` — index field ordering
- `explain_query()`, `index_stats()`

`src/test_indexes.py` — ۷ تست.

## مبحث ۵ — Index Tradeoffs

| Pro | Con |
|---|---|
| Fast queries | Slow writes |
| Sorted results | Disk space |
| Unique constraints | Memory usage |
| Covered queries | Maintenance |

## کد
- Index creation + ESR + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Slow writes | too many indexes | audit + remove unused |
| Index not used | wrong field order | ESR rule + explain() |
| Memory pressure | large indexes | partial indexes |
| Duplicate keys | non-unique index | unique=True |

## بهترین Practices
- [ ] index frequently queried fields
- [ ] compound indexes per ESR rule
- [ ] `explain()` برای query analysis
- [ ] TTL برای temporary data
- [ ] text index برای search
- [ ] monitor index usage (`$indexStats`)
- [ ] remove unused indexes

## جمع‌بندی

MongoDB indexes را پیاده کردید.

**جلسهٔ بعدی:** session-119 — MongoDB Aggregation Pipeline

## لینک‌های مرتبط
- session-117 — schema design
- session-119 — aggregation
- session-121 — performance
- MongoDB docs: indexes
