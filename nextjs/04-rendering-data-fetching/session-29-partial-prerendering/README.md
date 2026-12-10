# جلسه ۲۹ — Partial Prerendering (PPR)

## اهداف یادگیری
- PPR را به‌عنوان ترکیب static + dynamic بفهمید.
- `experimental_ppr` در next.config را بشناسید.
- Suspense با static shell را ترکیب کنید.
- چه زمانی PPR بهتر از ISR یا SSR است را بدانید.

## پیش‌نیازها
- جلسه ۲۸

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### PPR چیست؟
در Next.js 15 experimental — ترکیب:
- **Static shell** — بخش‌های static صفحه در build time prerender می‌شوند
- **Dynamic holes** — بخش‌های dynamic با Suspense بعداً stream می‌شوند

### مثال
```tsx
export default function Page() {
  return (
    <main>
      <header>Static — prerendered</header>
      <Suspense fallback={<Skeleton />}>
        <DynamicUserData /> {/* stream می‌شود */}
      </Suspense>
      <footer>Static</footer>
    </main>
  );
}
```
نتیجه: shell سریع لود می‌شود، dynamic parts بعداً.

### فعال‌سازی
```ts
// next.config.ts
const nextConfig = {
  experimental: {
    ppr: "incremental", // یا true
  },
};
```

### چه زمانی؟
- صفحات با mix static + dynamic
- dashboard با sidebar static + content dynamic
- blog با layout static + comments dynamic

### محدودیت‌ها
- Experimental — API ممکن است تغییر کند
- نیاز به Suspense boundaries برای dynamic parts
- بعضی dynamic APIs ممکن است کل صفحه را dynamic کنند

## کد جلسه
`src/` — PPR config + Suspense boundaries.

## جمع‌بندی
PPR = بهترین هر دو جهان — static speed + dynamic freshness. جلسهٔ بعد Capstone فاز ۳.
