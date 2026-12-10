# جلسه ۱۹ — Parallel و Intercepting Routes

## اهداف یادگیری
- Parallel Routes با `@slot` را بفهمید.
- Intercepting Routes با `(.)` matcher را بشناسید.
- `default.tsx` برای parallel slots را یاد بگیرید.
- use caseهای واقعی (modal، sidebar+dashboards) را ببینید.

## پیش‌نیازها
- جلسه ۱۸

## مدت زمان پیشنهادی
۹۰ دقیقه

## توضیح تئوری

### Parallel Routes — @slot
چند صفحه را در یک layout کنار هم رندر کنید:
```
app/
├── layout.tsx          # children + analytics + team
├── @analytics/
│   ├── default.tsx     # fallback
│   └── page.tsx
├── @team/
│   ├── default.tsx
│   └── page.tsx
└── page.tsx            # children
```
```tsx
// layout.tsx
export default function Layout({ children, analytics, team }) {
  return (
    <>
      {children}
      <div className="grid">
        <div>{analytics}</div>
        <div>{team}</div>
      </div>
    </>
  );
}
```

### Intercepting Routes — modal pattern
وقتی از یک صفحه به صفحهٔ دیگر می‌روید، به‌جای navigate کامل، یک modal نشان می‌دهید:
```
app/
├── feed/page.tsx
├── feed/(.)photo/[id]/page.tsx    # intercepts /photo/[id] from /feed
├── photo/[id]/page.tsx            # full page version
└── layout.tsx                     # renders modal + children
```
Matcherها:
- `(.)` — هم‌سطح
- `(..)` — یک سطح بالاتر
- `(...)` — از root
- `(..)(..)` — دو سطح بالاتر

### use case
- Modal عکس در feed بدون leaving page
- Sidebar + main content مستقل
- Multi-panel dashboards

## کد جلسه
`src/` — parallel routes demo + intercepting modal.

## جمع‌بندی
Parallel و intercepting routing برای UIهای complex است. جلسهٔ بعد Middleware.
