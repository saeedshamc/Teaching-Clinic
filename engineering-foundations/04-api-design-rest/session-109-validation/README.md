# جلسهٔ ۱۰۹ — API Validation

## اهداف یادگیری
- چرا validation server-side مهم است
- Schema-based validation
- Type coercion و strict checking
- Nested validation
- Field-level error reporting
- Validation vs sanitization

## پیش‌نیازها
- session-98 (error format)، 104 (OpenAPI schemas)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Validation Layers

```
Client-side → UX (fast feedback)
Server-side → Security (never trust client)
Database → Integrity (constraints)
```

**هرگز فقط client-side validation نکنید** — attacker bypass می‌کند.

## مبحث ۲ — Validation Rules

| Type | Checks |
|---|---|
| string | min/max length, pattern, format (email, URL) |
| integer | min/max value, not bool |
| boolean | strict true/false |
| array | min/max items, item validation |
| object | required fields, nested validation |
| enum | allowed values |

## مبحث ۳ — کد

`src/validation.py`:

- `Validator` class — fluent validation: string, integer, email, enum, boolean, array, nested
- `ValidationError` — field + message + value
- `error_response()` — RFC 9457 format
- `validate_schema()` — JSON-schema-like dict validation

`src/test_validation.py` — ۶ تست.

## مبحث ۴ — Validation Strategy

```python
# Fluent style
v = Validator()
name = v.string(data, "name", min_len=1, max_len=100)
age = v.integer(data, "age", min_val=0, max_val=150)
email = v.email(data, "email")
if not v.is_valid():
    return v.error_response(), 422
```

## مبحث ۵ — Common Mistakes

| Mistake | Why bad | Fix |
|---|---|---|
| Trust client types | `"30"` vs `30` | strict type check |
| bool as int | `True == 1` in Python | `isinstance(val, int) and not isinstance(val, bool)` |
 | Vague errors | "invalid" | field-specific messages |
| No nested validation | shallow check | recursive validation |
| Missing required | `None` passes | explicit required check |

## کد
- Validator + schema validation + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Type confusion | `"1"` vs `1` | strict isinstance |
| Bool bypass | `True` as int | exclude bool explicitly |
| ReDoS | catastrophic regex | safe patterns یا length limits |
| Info leak | error reveals schema | generic messages for 500 |

## بهترین Practices
- [ ] validate همهٔ inputs server-side
- [ ] strict type checking (نه coercion)
- [ ] field-level error messages
- [ ] RFC 9457 error format
- [ ] whitelist enums
- [ ] length limits برای strings
- [ ] nested object validation
- [ ] sanitize output (نه فقط input)

## جمع‌بندی

API validation را پیاده کردید.

**جلسهٔ بعدی:** session-110 — API Testing

## لینک‌های مرتبط
- session-98 — error format
- session-104 — OpenAPI schemas
- session-110 — API testing
- session-111 — mocking
