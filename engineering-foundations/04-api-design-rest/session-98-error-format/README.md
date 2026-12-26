# جلسهٔ ۹۸ — Error Format و RFC 9457 Problem Details

## اهداف یادگیری
- چرا error format استاندارد مهم است
- RFC 9457 problem+json
- ProblemDetail structure
- Extension members
- Error type URIs
- Error handling در API

## پیش‌نیازها
- session-91 (HTTP status codes)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Problem Details؟

بدون استاندارد، هر API error format خودش را دارد:
```json
{"error": "not found"}
{"message": "User does not exist", "code": 404}
{"errors": [{"field": "x"}]}
```

**RFC 9457** یک format واحد تعریف می‌کند که:
- ماشین‌خوان و extensible است
- `type` URI برای documentation
- `status` HTTP status code
- `detail` human-readable
- extension members برای domain-specific data

## مبحث ۲ — Structure

```json
{
  "type": "https://api.example.com/problems/validation",
  "title": "Validation Failed",
  "status": 422,
  "detail": "One or more fields are invalid",
  "instance": "/api/v1/patients",
  "errors": [{"field": "email", "message": "invalid format"}],
  "request_id": "req-abc123"
}
```

| Member | Required | Meaning |
|---|---|---|
| `type` | yes | URI به documentation (یا `about:blank`) |
| `title` | yes | short human-readable |
| `status` | yes | HTTP status code |
| `detail` | no | specific explanation برای این occurrence |
| `instance` | no | URI of specific occurrence |

## مبحث ۳ — کد

`src/errors.py`:

- `ProblemDetail` dataclass — RFC 9457 structure + extensions
- `APIError` base + concrete errors (BadRequest, Unauthorized, Forbidden, NotFound, Conflict, ValidationError, RateLimitError, InternalError)
- `handle_error()` — convert exception to response، no internal leak

`src/test_errors.py` — ۵ تست.

## مبحث ۴ — Best Practices

1. **`type` URI باید documentation داشته باشد** — نه فقط status code
2. **`detail` را برای این request خاص بنویسید** — نه generic
3. **Extension members را مستند کنید** — `errors`, `request_id`
4. **هرگز internal details ندهید** — stack traces، SQL errors
5. **`request_id` برای tracing** — client می‌تواند report کند
6. **Validation errors field-level** — نه فقط "invalid"

## کد
- Error hierarchy + handler + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Client نمی‌تواند error parse کند | inconsistent format | RFC 9457 standard |
| Internal details leak | `str(e)` در response | generic message + log internally |
| `type` بدون docs | undocumented URI | problem type registry |
| Validation error vague | "invalid input" | field-level errors array |

## بهترین Practices
- [ ] همهٔ errors با problem+json
- [ ] `type` URI → documentation page
- [ ] `request_id` در همهٔ errors
- [ ] field-level validation errors
- [ ] generic 500 — internals فقط در logs

## جمع‌بندی

RFC 9457 error format را پیاده کردید.

**جلسهٔ بعدی:** session-99 — Idempotency و Safe Retries

## لینک‌های مرتبط
- session-91 — HTTP status codes
- session-99 — idempotency
- session-100 — bulk operations
- session-114 — error handling در production
