# جلسه ۲۲ — loading، error و not-found

## اهداف یادگیری
- `loading.tsx` برای instant loading states بسازید.
- `error.tsx` برای error boundaries بنویسید.
- `not-found.tsx` برای 404 سفارشی بسازید.
- سطوح مختلف این فایل‌ها را بشناسید.

## پیش‌نیازها
- جلسه ۲۱

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### loading.tsx — Suspense خودکار
```tsx
// app/dashboard/loading.tsx
export default function Loading() {
  return <div>Loading dashboard...</div>;
}
```
Next آن را در `<Suspense>` wrap می‌کند — تا page آماده شود، loading نمایش داده می‌شود. **فوری** رندر می‌شود (بدون انتظار server).

### error.tsx — Error Boundary
```tsx
"use client"; // الزامی — event handlers لازم دارد
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div>
      <h2>Something went wrong</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```
- باید `"use client"` باشد (reset handler)
- `error` و `reset` props می‌گیرد
- در سطح route یا global قابل تعریف است

### not-found.tsx — 404
```tsx
// app/not-found.tsx (global)
export default function NotFound() {
  return <h1>404 — Page not found</h1>;
}
```
- با `notFound()` در هر page/layout صدا زده می‌شود
- یا برای routeهای ناموجود خودکار

### سطوح
```
app/
├── error.tsx           # global error
├── not-found.tsx       # global 404
├── dashboard/
│   ├── error.tsx       # فقط dashboard errors
│   ├── loading.tsx
│   └── not-found.tsx   # فقط dashboard 404s
└── blog/[slug]/
    └── not-found.tsx   # فقط blog posts
```

## کد جلسه
`src/` — loading/error/not-found در چند سطح.

## جمع‌بندی
این فایل‌ها UX حرفه‌ای می‌سازند. فاز ۲ با این جلسه کامل شد — فاز ۳ با Server/Client Components شروع می‌شود.
