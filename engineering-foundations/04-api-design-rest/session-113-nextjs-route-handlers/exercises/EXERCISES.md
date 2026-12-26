# تمرین‌ها — جلسهٔ ۱۱۳

## آسان
1. `/api/doctors/route.js` را اضافه کنید — GET list + POST create.
2. `[id]/route.js` را برای appointments هم اضافه کنید.

## متوسط
3. Zod schema validation اضافه کنید — `const PatientSchema = z.object({...})`.
4. Middleware برای auth اضافه کنید — `middleware.js` با Bearer token check.

## سخت
5. Server Actions را برای mutations مقایسه کنید — `app/actions.js`.
6. Edge runtime config اضافه کنید — `export const runtime = 'edge'`.
