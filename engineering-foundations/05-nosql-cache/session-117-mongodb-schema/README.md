# جلسهٔ ۱۱۷ — MongoDB Schema Design & Modeling Patterns

## اهداف یادگیری
- Embedding vs Referencing decision
- Schema patterns: embed, reference, bucket, subset
- Document size limits (16MB)
- Schema validation در app layer
- Denormalization tradeoffs

## پیش‌نیازها
- session-116 (CRUD)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Core Patterns

### ۱. Embed (One-to-Few)
```javascript
// Patient with few appointments — read together
{ "name": "Ali", "appointments": [{...}, {...}] }
```
**Use when:** bounded array (<100 items)، always read together، no cross-collection queries needed.

### ۲. Reference (One-to-Many)
```javascript
// Orders reference products
// orders: {"items": [{"product_id": "...", "qty": 2}]}
// products: {"_id": "...", "name": "Widget"}
```
**Use when:** many items، child docs large، need to query children independently.

### ۳. Bucket (Time-Series)
```javascript
// Events grouped by hour — bounded arrays
{ "_id": "events_2025-01-01_10", "events": [...100 items...] }
```
**Use when:** high-volume time-series data، need bounded document size.

### ۴. Subset
```javascript
// Product embeds top 3 reviews + links to all
{ "name": "Widget", "top_reviews": [...3 items...] }
```
**Use when:** need quick access to subset + full data separately.

## مبحث ۲ — Decision Rules

| Question | Embed | Reference |
|---|---|---|
| Read together always? | ✅ | ❌ |
| Array bounded (<100)? | ✅ | ❌ |
| Need to query children? | ❌ | ✅ |
| Child docs large? | ❌ | ✅ |
| Many-to-many? | ❌ | ✅ |

## مبحث ۳ — کد

`src/schema.py`:

- `embed_pattern()` — patient + embedded appointments
- `reference_pattern()` — orders → product references
- `bucket_pattern()` — hourly event buckets
- `subset_pattern()` — product + top reviews
- `SchemaValidator` — field type/required/enum/min/max validation

`src/test_schema.py` — ۵ تست.

## مبحث ۴ — Document Limits

- **16MB max** per document
- **100 levels** max nesting
- Arrays: aim <1000 items, prefer bucketing

## مبحث ۵ — Denormalization

```javascript
// Denormalized: patient name in appointment
{ "patient_name": "Ali", "doctor": "Dr. Smith" }
// Pro: no JOIN needed
// Con: update patient name → update all appointments
```

**Rule:** denormalize for read performance، accept write complexity.

## کد
- 4 patterns + validator + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Document too large | unbounded embedding | bucket یا reference |
| Update anomalies | denormalized data | careful update strategy |
| No schema enforcement | schemaless abuse | app-level validation |
| Over-embedding | everything in one doc | pattern selection rules |

## بهترین Practices
- [ ] embed for read-together bounded data
- [ ] reference for many-to-many
- [ ] bucket for time-series
- [ ] subset for partial copies
- [ ] validate schema در app layer
- [ ] monitor document sizes
- [ ] index frequently queried fields (session-118)

## جمع‌بندی

MongoDB schema patterns را پیاده کردید.

**جلسهٔ بعدی:** session-118 — MongoDB Indexes

## لینک‌های مرتبط
- session-116 — CRUD
- session-118 — indexes
- session-119 — aggregation
- session-117 — MongoDB docs
