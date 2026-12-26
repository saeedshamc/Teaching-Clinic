# جلسهٔ ۱۱۵ — SQL vs NoSQL: Decision Making

## اهداف یادگیری
- SQL vs NoSQL fundamental differences
- CAP theorem در عمل
- Workload-based database selection
- Polyglot persistence
- Decision framework

## پیش‌نیازها
- session-91 تا 114 (API phase)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — SQL vs NoSQL

| Aspect | SQL | NoSQL |
|---|---|---|
| Schema | fixed, predefined | flexible, dynamic |
| Scaling | vertical (mostly) | horizontal |
| Consistency | strong (ACID) | eventual (BASE) |
| Joins | native | application-level |
| Transactions | full ACID | limited (MongoDB 4.0+) |
| Query | SQL | varied (MongoDB query, Redis commands) |

## مبحث ۲ — CAP Theorem

```
During a network partition, choose:
- Consistency (CP): reject writes until consistent (MongoDB, HBase)
- Availability (AP): accept writes, resolve later (Cassandra, DynamoDB)
```

**Reality:** most systems are CP or AP depending on configuration.

## مبحث ۳ — When to Use What

### SQL (PostgreSQL, MySQL)
- Financial transactions (ACID)
- Relational data with JOINs
- Complex queries, reporting
- Schema stability مهم است

### NoSQL Document (MongoDB)
- Flexible/evolving schema
- Horizontal scaling
- Nested/hierarchical data
- Rapid prototyping

### NoSQL Key-Value (Redis)
- Caching
- Sessions
- Real-time data
- Leaderboards, rate limiting

### NoSQL Wide-Column (Cassandra)
- Write-heavy workloads
- Time-series at scale
- Global distribution

## مبحث ۴ — کد

`src/decision.py`:

- `WorkloadType` enum — transactional, document, time_series, etc.
- `DatabaseChoice` — name, type, reasons, tradeoffs
- `recommend_database()` — workload + requirements → recommendations
- `compare_databases()` — comparison matrix

`src/test_decision.py` — ۶ تست.

## مبحث ۵ — Polyglot Persistence

```
User profiles → PostgreSQL (relational)
Sessions/cache → Redis (key-value)
Product catalog → MongoDB (documents)
Analytics events → ClickHouse (columnar)
Search → Elasticsearch
```

**Rule:** هر data type را در بهترین-fit database بگذارید — نه force-fit.

## کد
- Decision framework + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Wrong DB choice | hype-driven | workload analysis first |
| Schema migration hell | NoSQL for relational | SQL برای stable schema |
| Consistency bugs | eventual consistency surprise | understand CAP tradeoffs |
| Too many DBs | polyglot overkill | start simple, add when needed |

## بهترین Practices
- [ ] start with PostgreSQL ( versatile)
- [ ] add Redis برای caching/session
- [ ] MongoDB برای document-heavy domains
- [ ] understand consistency requirements
- [ ] measure before scaling horizontally
- [ ] document data ownership per service

## جمع‌بندی

Database selection framework را پیاده کردید.

**جلسهٔ بعدی:** session-116 — MongoDB CRUD (mongomock)

## لینک‌های مرتبط
- session-116 تا 121 — MongoDB series
- session-122 تا 132 — Redis series
- session-133 — Django/Next.js integration
- فاز ۵ — DSA (data structures context)
