# جلسهٔ ۹۴ — REST Principles و Resource Modeling

## اهداف یادگیری
- ۶ قید REST (Fielding constraints)
- Resource modeling با اسم نه فعل
- Collections، items و sub-resources
- Nested resources vs flat
- URL design rules

## پیش‌نیازها
- session-91 تا 93 (HTTP, caching, CORS)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — REST چیست؟

**RE**presentational **S**tate **T**ransfer — معماری برای distributed systems. مهم‌ترین قیدها:

1. **Client-Server** — جداسازی concerns
2. **Stateless** — هر request مستقل؛ server state ندارد
3. **Cacheable** — responses باید cacheable باشند
4. **Uniform Interface** —-resource ها با URI، representation استاندارد
5. **Layered System** — client نمی‌داند به server مستقیم یا proxy وصل است
6. **Code on Demand** (اختیاری) — server می‌تواند executable code بفرستد

## مبحث ۲ — Resource Modeling

**Resource = اسم، نه فعل.**

| Wrong (RPC-style) | Right (REST) |
|---|---|
| `/getPatient/42` | `GET /patients/42` |
| `/createAppointment` | `POST /appointments` |
| `/deleteVisit/7` | `DELETE /visits/7` |
| `/patientAppointments` | `GET /patients/42/appointments` |

## مبحث ۳ — Collections vs Items vs Sub-resources

```
/api/v1/patients          → collection (لیست + create)
/api/v1/patients/42       → item (read/update/delete)
/api/v1/patients/42/appointments → sub-collection
/api/v1/patients/42/appointments/7 → sub-item
```

**Rule:** sub-resource فقط وقتی که lifecycle مستقل دارد. `appointment` مال `patient` نیست — appointment یک resource مستقل است که به patient و doctor link می‌شود:

```
GET /appointments?patient_id=42   # بهتر از nested برای independent resources
```

## مبحث ۴ — کد

`src/resources.py` — resource map برای سیستم کلینیک:

- `RESOURCES` — patients, doctors, appointments, visits با fields، subresources، methods
- `url_for()` — URL generation
- `analyze_url()` — URL parsing
- `validate_field()` — field validation
- `is_valid_collection()` — collection check

`src/test_resources.py` — ۶ تست: collections، URL generation/parsing، fields، subresources، methods.

## مبحث ۵ — Design Rules

1. **Plurals برای collections** — `/patients` نه `/patient`
2. **IDs در URL** — `/patients/42` نه `/patients?id=42`
3. **Hyphens برای چندکلمه‌ای** — `/order-items` نه `/orderItems`
4. **No verbs in URLs** — actionها با HTTP method یا sub-resource
5. **Filtering با query params** — `?status=active&doctor_id=5`
6. **Nesting حداکثر ۲ level** — `/patients/42/appointments/7` OK، عمیق‌تر نه

## کد
- Resource model + tests — همه پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `/getUser` style URLs | verb در URL | nouns + HTTP methods |
| Deep nesting | `/a/1/b/2/c/3` | flat + query params |
| Inconsistent naming | camelCase vs snake | یک convention انتخاب کنید |
| Sub-resource abuse | هر چیز nested | فقط lifecycle مستقل |

## بهترین Practices
- [ ] nouns نه verbs در URL
- [ ] plural collections
- [ ] max 2-level nesting
- [ ] filter با query params
- [ ] document resource model قبل از implementation

## جمع‌بندی

Resource modeling را با nouns و hierarchy پیاده کردید.

**جلسهٔ بعدی:** session-95 — URL Design و Versioning

## لینک‌های مرتبط
- session-91 — HTTP methods (uniform interface)
- session-96 — Pagination/Filtering/Sorting
- session-103 — DRF implementation
- session-113 — API ecosystem
