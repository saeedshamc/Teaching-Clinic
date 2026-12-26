# جلسهٔ ۱۱۳ — Next.js Route Handlers

## اهداف یادگیری
- Next.js App Router structure
- Route Handlers (`route.js`)
- GET/POST/PUT/PATCH/DELETE exports
- Dynamic routes (`[id]`)
- Request/Response API
- Compared with DRF

## پیش‌نیازها
- session-112 (DRF — برای مقایسه)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Next.js App Router

```
app/
├── api/
│   ├── patients/
│   │   ├── route.js        → /api/patients (GET, POST)
│   │   └── [id]/
│   │       └── route.js    → /api/patients/:id (GET, PATCH, DELETE)
│   └── appointments/
│       └── route.js        → /api/appointments
└── page.js                 → frontend pages
```

## مبحث ۲ — Route Handler Syntax

```javascript
// app/api/patients/route.js
export async function GET(request) { ... }
export async function POST(request) { ... }

// app/api/patients/[id]/route.js
export async function GET(request, { params }) { ... }
export async function PATCH(request, { params }) { ... }
export async function DELETE(request, { params }) { ... }
```

## مبحث ۳ — Request/Response API

```javascript
// Parse JSON body
const body = await request.json()

// Query params
const { searchParams } = new URL(request.url)
const page = searchParams.get("page")

// Return JSON
return Response.json(data, { status: 201 })

// Return empty
return new Response(null, { status: 204 })
```

## مبحث ۴ — کد

`src/app/api/` — Next.js-style route handlers:
- `patients/route.js` — GET (list/filter/search/paginate) + POST (create with validation)
- `patients/[id]/route.js` — GET/PATCH/DELETE
- `appointments/route.js` — GET/POST
- `lib/store.js` — in-memory data store

`src/test_routes.mjs` — ۸ tests با `node --test`.

## مبحث ۵ — DRF vs Next.js Comparison

| Feature | DRF | Next.js Route Handlers |
|---|---|---|
| Language | Python | TypeScript/JavaScript |
| ORM | Django ORM | Prisma/Drizzle/none |
| Auth | Built-in | NextAuth/Auth.js |
| Validation | Serializers | Zod/manual |
| OpenAPI | drf-spectacular | manual/manual |
| Best for | Complex APIs, teams | Full-stack apps, rapid dev |

## کد
- Route handlers + tests — ۸ پاس (node --test)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Route not found | wrong file structure | check app/api/... path |
| Params undefined | wrong signature | `{ params }` second arg |
| Body parse error | no try/catch | wrap `await request.json()` |
| No validation | manual checks | Zod schema validation |
| State lost | serverless | external DB (not in-memory) |

## بهترین Practices
- [ ] Zod برای validation
- [ ] try/catch برای JSON parsing
- [ ] consistent error format (problem+json)
- [ ] route handlers برای simple APIs
- [ ] Server Actions برای mutations (alternative)
- [ ] middleware برای auth
- [ ] edge runtime برای performance

## جمع‌بندی

Next.js Route Handlers را پیاده و با DRF مقایسه کردید.

**جلسهٔ بعدی:** session-114 — API Ecosystem & Operations

## لینک‌های مرتبط
- session-112 — DRF implementation
- session-104 — OpenAPI
- session-114 — ecosystem overview
- Next.js course (پروژه‌های Next.js)
