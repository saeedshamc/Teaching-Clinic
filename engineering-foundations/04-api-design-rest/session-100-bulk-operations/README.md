# جلسهٔ ۱۰۰ — Bulk Operations

## اهداف یادگیری
- چرا bulk operations لازم‌اند
- Partial success vs atomic
- Batch size limits
- Per-item error reporting
- Transactional bulk

## پیش‌نیازها
- session-96 (pagination)، 98 (errors)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چرا Bulk؟

```
# Without bulk: 100 requests
POST /patients  → 201
POST /patients  → 201
... (100 times)

# With bulk: 1 request
POST /patients/bulk
{"items": [{...}, {...}, ...]}
```

**Benefits:**
- کمتر network overhead
- Atomic options
- Better for imports/migrations

## مبحث ۲ — Response Format

```json
{
  "total": 3,
  "succeeded": 2,
  "failed": 1,
  "results": [
    {"index": 0, "status": "success", "data": {"id": 1}},
    {"index": 1, "status": "success", "data": {"id": 2}},
    {"index": 2, "status": "error", "error": "name is required"}
  ]
}
```

**Per-item status** — نه all-or-nothing مگر اینکه explicit بخواهید.

## مبحث ۳ — کد

`src/bulk.py`:

- `BulkItemResult` / `BulkResult` — per-item results
- `BulkProcessor` — create_many, update_many, delete_many با per-item errors
- `TransactionalBulkProcessor` — all-or-nothing با rollback
- `MAX_BATCH` — limit برای abuse prevention

`src/test_bulk.py` — ۵ تست.

## مبحث ۴ — Design Decisions

| Approach | When | Pros | Cons |
|---|---|---|---|
| Partial success | imports، data migration | resilient | client must check per-item |
| Atomic | payments، orders | consistency | one failure = all fail |
| Async bulk | large datasets | non-blocking | complexity |

## مبحث ۵ — API Design

```
POST /api/v1/patients/bulk
{
  "items": [...],
  "atomic": false,  // default: partial success
  "dry_run": false  // validate only
}
```

## کد
- Bulk processor + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Huge batch timeout | 10000 items | MAX_BATCH limit |
| Partial data corruption | no per-item errors | per-item results |
| Rollback نمی‌شود | no transaction | atomic option |
| No idempotency | retry duplicate | idempotency-key per item |

## بهترین Practices
- [ ] MAX_BATCH limit (100 typical)
- [ ] per-item error reporting
- [ ] atomic option برای critical ops
- [ ] dry_run برای validation
- [ ] async برای large batches
- [ ] idempotency per item

## جمع‌بندی

Bulk operations را پیاده کردید.

**جلسهٔ بعدی:** session-101 — File Upload

## لینک‌های مرتبط
- session-96 — pagination
- session-99 — idempotency
- session-101 — file upload
- session-114 — bulk در production
