# جلسه ۲۴ — SSR، SSG، ISR و CSR

## اهداف یادگیری
- چهار rendering strategy را مقایسه کنید.
- `dynamic`, `revalidate`, `generateStaticParams` را تنظیم کنید.
- کدام strategy برای چه صفحه‌ای مناسب است را بدانید.
- trade-offهای performance و freshness را درک کنید.

## پیش‌نیازها
- جلسه ۲۳

## مدت زمان پیشنهادی
۹۰ دقیقه

## توضیح تئوری

### مقایسه
| Strategy | کجا render | چه زمانی | SEO | Freshness |
|---|---|---|---|---|
| **SSG** | Build time | `next build` | عالی | stale تا rebuild |
| **ISR** | Build + revalidate |_interval یا on-demand | عالی | تازه‌سازی دوره‌ای |
| **SSR** | هر request | runtime | عالی | همیشه fresh |
| **CSR** | Browser | client-side | ضعیف | dynamic |

### SSG — Static
```tsx
export const dynamic = "force-static";
// یا فقط بدون dynamic APIs
```
در `next build` HTML تولید می‌شود — سریع‌ترین.

### ISR — Incremental Static Regeneration
```tsx
export const revalidate = 3600; // هر ساعت revalidate
```
صفحه static می‌ماند ولی بعد از interval دوباره generate می‌شود. می‌توانید `revalidatePath` هم صدا بزنید.

### SSR — Dynamic
```tsx
export const dynamic = "force-dynamic";
// یا استفاده از cookies(), headers(), searchParams
```
هر request روی سرور render می‌شود — برای personalized content.

### CSR — Client-side
```tsx
"use client";
// یا fetch در useEffect
```
فقط برای interactive parts — نه کل صفحه.

### انتخاب
- Blog posts, docs → SSG/ISR
- Dashboard, user profile → SSR یا CSR
- Product list با real-time price → ISR با revalidate کوتاه

## کد جلسه
`src/` — صفحات با strategyهای مختلف.

## جمع‌بندی
انتخاب strategy = balance بین speed و freshness. جلسهٔ بعد Streaming.
