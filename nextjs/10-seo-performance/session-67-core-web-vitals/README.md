# جلسه ۶۷ — Core Web Vitals

## اهداف یادگیری
- LCP، INP و CLS را بفهمید.
- تصاویر و فونت را برای CWV بهینه کنید.
- `next/font` و `next/image` را درست استفاده کنید.

## پیش‌نیازها
- جلسه ۶۶

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Core Web Vitals
| Metric | meaning | good |
|---|---|---|
| LCP | Largest Contentful Paint | < 2.5s |
| INP | Interaction to Next Paint | < 200ms |
| CLS | Cumulative Layout Shift | < 0.1 |

### LCP بهینه‌سازی
- `priority` برای LCP image
- Server Component برای faster TTFB
- `next/image` با proper sizes

### CLS بهینه‌سازی
- ابعاد image را مشخص کنید (width/height یا fill+aspect)
- `next/font` برای جلوگیری از font shift
- skeleton loading به‌جای spinner

### INP بهینه‌سازی
- minimize client JS
- `useTransition` برای heavy updates
- debounce input handlers

## کد جلسه
`src/` — صفحه بهینه برای CWV.

## جمع‌بندی
CWV = ranking factor در Google. جلسهٔ بعد Image/Font optimization.
