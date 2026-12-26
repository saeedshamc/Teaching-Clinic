# جلسهٔ ۹۵ — URL Design و Versioning

## اهداف یادگیری
- قوانین طراحی URL
- URI path versioning
- Version negotiation strategies
- Backward compatibility
- Deprecation workflow

## پیش‌نیازها
- session-94 (resource modeling)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — URL Design Rules

| Rule | Good | Bad |
|---|---|---|
| Plurals | `/patients` | `/patient` |
| Kebab-case | `/order-items` | `/orderItems`, `/order_items` |
| No file ext | `/patients` + Accept | `/patients.json` |
| No verbs | `/patients/42` + DELETE | `/deletePatient/42` |
| No trailing slash | `/patients` | `/patients/` |
| IDs نه slugs برای API | `/patients/42` | `/patients/john-doe` |

## مبحث ۲ — Versioning Strategies

### ۱. URI Path (most common)
```
/api/v1/patients
/api/v2/patients
```
- ✅ Simple، visible، cache-friendly
- ❌ URL pollution

### ۲. Header
```
GET /patients
Accept-Version: 2
# یا
X-API-Version: 2
```
- ✅ Clean URLs
- ❌ Harder to test، browser نمی‌تواند به‌راحتی set کند

### ۳. Query Param
```
GET /patients?version=2
```
- ❌ Mixing concerns با filtering

### ۴. Media Type
```
Accept: application/vnd.clinic.v2+json
```
- ✅ Proper REST
- ❌ Complex، rarely used

## مبحث ۳ — کد

`src/api.py`:

- `validate_url()` — چک کردن URL با best practices (file ext، camelCase، verbs، trailing slash)
- `VersionedAPI` — route با version awareness، v1 vs v2 differences (PUT vs PATCH)
- `negotiate_version()` — path > header > default
- `version_compare()` — v10 > v2

`src/test_api.py` — ۵ تست.

## مبحث ۴ — Backward Compatibility

**Safe changes (no version bump):**
- Adding new fields به response
- Adding new optional query params
- Adding new endpoints

**Breaking changes (need v2):**
- Removing/renaming fields
- Changing field types
- Changing URL structure
- Changing semantics

## مبحث ۵ — Deprecation

```
1. Announce deprecation (changelog، docs، Sunset header)
2. Add Sunset header: Sunset: Sat, 31 Dec 2025 23:59:59 GMT
3. Keep old version working for grace period
4. Monitor usage — when near zero, remove
```

## کد
- URL validator + versioned router + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Version در query mixes with filters | `?version=2&status=active` | path یا header versioning |
| `v2` فقط برای یک field | over-versioning | minor changes بدون version bump |
| Old version runs forever | no sunset policy | deprecation timeline |
| camelCase URLs | JS convention | kebab-case برای URLs |

## بهترین Practices
- [ ] URI path versioning برای simplicity
- [ ] version را در docs و changelog نگه دارید
- [ ] Sunset header برای deprecation
- [ ] backward compatible changes را بدون version bump انجام دهید
- [ ] validate URL conventions در CI

## جمع‌بندی

URL rules و versioning را پیاده کردید.

**جلسهٔ بعدی:** session-96 — Pagination، Filtering و Sorting

## لینک‌های مرتبط
- session-94 — resource modeling
- session-106 — RFC 9457 errors
- session-114 — API ecosystem (versioning در production)
