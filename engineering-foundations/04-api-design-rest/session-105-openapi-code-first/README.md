# جلسهٔ ۱۰۵ — OpenAPI Code-First و Documentation

## اهداف یادرسی
- Code-first approach
- Auto-generating OpenAPI از code
- Spec endpoint (`/openapi.json`)
- Documentation UI (Swagger/ReDoc)
- Client generation
- Spec ↔ code sync

## پیش‌نیازها
- session-104 (design-first)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Code-First Flow

```
Code (routes + decorators) → auto-generate spec → docs UI
```

**Benefits:**
- Spec همیشه sync با code
- Less manual work
- Rapid prototyping

**Trade-off:** spec quality depends on code quality.

## مبحث ۲ — کد

`src/code_first.py`:

- `OpenAPIBuilder` — accumulate paths, schemas → build spec
- `@openapi_route` decorator — auto-register routes
- Flask app با decorated endpoints
- `/openapi.json` — serve spec
- `/docs` — documentation UI (simplified)

`src/test_codegen.py` — ۵ تست.

## مبحث ۳ — Documentation UI

### Swagger UI
```html
<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css">
<script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
<script>SwaggerUIBundle({url: "/openapi.json", dom_id: "#swagger-ui"})</script>
```

### ReDoc
```html
<redoc spec-url="/openapi.json"></redoc>
<script src="https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js"></script>
```

## مبحث ۴ — Client Generation

```bash
# TypeScript client
npx openapi-typescript openapi.json -o client.ts

# Python client
openapi-generator generate -i openapi.json -g python -o client/

# Orval (React hooks)
npx orval --input openapi.json --output client/
```

## مبحث ۵ — Spec Validation در CI

```yaml
# GitHub Actions
- name: Lint OpenAPI
  run: npx @redocly/cli lint openapi.yaml
- name: Breaking changes
  run: npx @openapi-diff/cli openapi.yaml --base main
```

## کد
- Code-first generator + docs + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Spec ناقص | decorators incomplete | code review + lint |
| Docs outdated | manual spec | auto-generate در CI |
| Client drift | spec تغییر بدون notify | contract tests |
| Circular imports | builder ↔ routes | separate spec module |

## بهترین Practices
- [ ] code-first برای speed، design-first برای contracts
- [ ] `/openapi.json` public endpoint
- [ ] Swagger UI یا ReDoc برای humans
- [ ] client generation در CI
- [ ] spec lint + breaking change detection
- [ ] version spec با API version

## جمع‌بندی

Code-first OpenAPI و documentation را پیاده کردید.

**جلسهٔ بعدی:** session-106 — API Authentication & Authorization

## لینک‌های مرتبط
- session-104 — design-first
- session-106 — auth
- session-112 — DRF implementation
- session-113 — Next.js route handlers
