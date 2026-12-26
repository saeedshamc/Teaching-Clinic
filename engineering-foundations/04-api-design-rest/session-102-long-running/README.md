# جلسهٔ ۱۰۲ — Long-Running Operations

## اهداف یادگیری
- چرا async operations لازم‌اند
- Job pattern برای REST APIs
- Status polling
- Progress tracking
- Job cancellation
- Production job queues

## پیش‌نیازها
- session-100 (bulk)، 101 (file upload)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Async؟

```
POST /reports/generate  →  takes 5 minutes
Client waits → timeout → retry → duplicate work!
```

**Solution:** job pattern
```
POST /operations → 202 Accepted + job_id
GET /operations/{id} → status + progress + result
```

## مبحث ۲ — Job Lifecycle

```
QUEUED → RUNNING → SUCCEEDED
                → FAILED
QUEUED → CANCELLED
```

## مبحث ۳ — کد

`src/jobs.py`:

- `Job` dataclass — id, type, status, progress, result, error, timestamps
- `JobQueue` — submit, get, list, cancel با threading
- `JobAPI` — REST-style interface: create_operation, get_operation, list_operations

`src/test_jobs.py` — ۴ تست.

## مبحث ۴ — REST Design

```
POST /api/v1/operations
{"type": "report", "params": {...}}
→ 202 Accepted
{"id": "abc", "status": "queued", "status_url": "/operations/abc"}

GET /api/v1/operations/abc
→ {"status": "running", "progress": 45, ...}

GET /api/v1/operations?status=succeeded
→ [list of completed jobs]
```

## مبحث ۵ — Production Considerations

| Concern | Solution |
|---|---|
| Persistence | Redis/RabbitMQ + database |
| Scaling | Celery, RQ, Sidekiq |
| Monitoring | job metrics, alerts |
| Retry | automatic retry on failure |
| Webhooks | notify on completion (session-103) |

## کد
- Job queue + API + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Client timeout | sync long operation | async job pattern |
| Duplicate jobs | retry without idempotency | idempotency-key |
| Lost jobs | in-memory only | persistent queue |
| No progress | black box | progress field updates |

## بهترین Practices
- [ ] 202 Accepted برای async
- [ ] status_url در response
- [ ] progress percentage
- [ ] idempotency-key برای job creation
- [ ] webhook notification (به‌جای polling)
- [ ] job retention policy

## جمع‌بندی

Long-running operations را پیاده کردید.

**جلسهٔ بعدی:** session-103 — Webhooks

## لینک‌های مرتبط
- session-99 — idempotency
- session-103 — webhooks
- session-114 — job queues در production
