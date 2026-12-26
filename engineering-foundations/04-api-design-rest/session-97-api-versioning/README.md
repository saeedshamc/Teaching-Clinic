# جلسهٔ ۹۷ — API Versioning (Deep Dive)

## اهداف یادگیری
- Versioning strategies مقایسه‌ای
- Content negotiation برای version
- Deprecation workflow
- Migration path بین versions
- Version registry pattern

## پیش‌نیازها
- session-95 (URL design — versioning مقدمه‌ای)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — استراتژی‌ها مقایسه‌ای

| Strategy | Example | Pros | Cons |
|---|---|---|---|
| URI path | `/api/v2/patients` | simple، visible | URL pollution |
| Header | `Accept-Version: 2` | clean URLs | hard to test |
| Media type | `vnd.api.v2+json` | REST-pure | complex |
| Query param | `?version=2` | easy | mixes concerns |

**پیشنهاد دوره:** URI path برای most APIs — سادگی و cache-friendliness.

## مبحث ۲ — Version Registry

`src/versioning.py`:

- `APIVersion` — version, released, deprecated, sunset, breaking_changes, features
- `VersionRegistry` — register, get, latest, supported, is_deprecated, migration_path
- `negotiate_version()` — media type > path > default(latest)
- `deprecation_headers()` — Deprecation/Sunset/Link headers (RFC 8594/9745)

`src/test_versioning.py` — ۴ تست.

## مبحث ۳ — Breaking vs Non-breaking

**Non-breaking (بدون version bump):**
- فیلد جدید به response
- endpoint جدید
- optional query param جدید
- فیلد موجود nullable شد

**Breaking (نیاز به v_next):**
- حذف/تغییرنام فیلد
- تغییر type فیلد
- تغییر URL structure
- تغییر semantics (مثلاً `status=1` حالا meaning متفاوت)

## مبحث ۴ — Deprecation Workflow

```
1. v_old deprecate announce → Deprecation: true header
2. Sunset header → date when removal happens
3. Migration guide در docs
4. Monitor usage (logs, metrics)
5. When usage ~0 → remove version
```

## کد
- Registry + negotiation + headers + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Clientها روی v_old می‌مانند | no sunset communication | Deprecation+Sunset headers |
| v_latest برگردد به v_old | default به latest نه pinned | client باید version specify کند |
| Migration path ناقص | breaking_changes ثبت نشده | registry را enforce کنید |
| Media type negotiationignore شود | fallback به latest | explicit error برای unsupported |

## بهترین Practices
- [ ] version را در registry مرکزی track کنید
- [ ] Sunset header برای deprecation
- [ ] migration guide برای هر major version
- [ ] minimum ۶ ماه grace period
- [ ] usage metrics قبل از removal

## جمع‌بندی

Versioning strategy و deprecation workflow را پیاده کردید.

**جلسهٔ بعدی:** session-98 — Error Format (RFC 9457 Problem Details)

## لینک‌های مرتبط
- session-95 — URL design مقدمه‌ای
- session-98 — error handling
- session-114 — deprecation در production
