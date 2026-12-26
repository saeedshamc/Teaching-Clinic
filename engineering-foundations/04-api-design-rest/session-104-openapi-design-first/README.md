# جلسهٔ ۱۰۴ — OpenAPI Design-First

## اهداف یادگیری
- OpenAPI 3.x چیست
- Design-first approach
- Spec structure: paths, components, schemas
- $ref reusable components
- Spec validation
- Problem Details در spec

## پیش‌نیازها
- session-94 تا 98 (REST, versioning, errors)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Design-First vs Code-First

| Approach | Flow | Best for |
|---|---|---|
| **Design-first** | Spec → code generators → implementation | large teams، contract-first |
| **Code-first** | Code → auto-generate spec | small teams، rapid prototyping |

**این جلسه:** design-first — spec را اول می‌نویسیم.

## مبحث ۲ — Spec Structure

```yaml
openapi: 3.1.0
info: {title, version, description}
servers: [{url}]
paths:
  /patients:
    get: {parameters, responses}
    post: {requestBody, responses}
components:
  schemas: {Patient, PatientInput}
  responses: {BadRequest, NotFound}
```

## مبحث ۳ — کد

`src/openapi.yaml` — کامل spec برای Clinic API:
- `/patients` GET (list با pagination/filtering) + POST (create)
- `/patients/{id}` GET/PATCH/DELETE
- Components: Patient, PatientInput, PaginationMeta, ProblemDetail
- RFC 9457 error responses

`src/validate_spec.py` — minimal OpenAPI validator:
- required fields check
- version format
- path validation
- responses check
- $ref resolution

`src/test_openapi.py` — ۶ تست.

## مبحث ۴ — Validation Rules

```
✅ openapi: 3.x.x
✅ info.title + info.version
✅ paths start with /
✅ every operation has responses
✅ status codes are 3-digit or "default"
✅ $ref resolves to existing component
```

## کد
- OpenAPI spec + validator + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Spec و code out of sync | manual spec | code-first یا contract tests |
| Missing error responses | فقط 200 documented | all status codes |
| Circular $refs | A→B→A | flatten یا careful design |
| Unused components | dead schemas | lint for unused |

## بهترین Practices
- [ ] design-first برای new APIs
- [ ] components برای reusability
- [ ] problem+json برای errors
- [ ] examples برای complex schemas
- [ ] spec lint در CI
- [ ] spec ↔ code sync tests

## جمع‌بندی

OpenAPI design-first را پیاده کردید.

**جلسهٔ بعدی:** session-105 — OpenAPI Code-First و Documentation

## لینک‌های مرتبط
- session-98 — error format
- session-105 — code-first generation
- session-112 — DRF implementation
- session-113 — Next.js route handlers
