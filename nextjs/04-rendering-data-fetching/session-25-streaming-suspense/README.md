# جلسه ۲۵ — Streaming و Suspense

## اهداف یادگیری
- Suspense boundary بسازید.
- Async Server Components را stream کنید.
- `loading.tsx` و manual `<Suspense>` را ترکیب کنید.
- progressive rendering را درک کنید.

## پیش‌نیازها
- جلسه ۲۴

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### مشکل
صفحه منتظر همهٔ data می‌ماند — کاربر صفحهٔ خالی می‌بیند.

### حل: Suspense + Streaming
```tsx
import { Suspense } from "react";

export default function Page() {
  return (
    <main>
      <Header /> {/* instant */}
      <Suspense fallback={<Skeleton />}>
        <SlowComponent /> {/* stream می‌شود */}
      </Suspense>
      <Footer /> {/* instant */}
    </main>
  );
}
```
بخش‌های independent جداگانه stream می‌شوند — کاربر زودتر محتوا می‌بیند.

### Async Server Component داخل Suspense
```tsx
async function SlowData() {
  const data = await fetch("..."); // slow
  return <div>{data}</div>;
}

<Suspense fallback={<p>Loading data...</p>}>
  <SlowData />
</Suspense>
```

### loading.tsx = Suspense خودکار
`loading.tsx` در هر route خودش Suspense boundary می‌سازد — برای کل page.

### Parallel data fetching
```tsx
// دو Suspense جدا — هر کدام مستقل stream می‌شوند
<Suspense fallback={<SkeletonA />}><DataA /></Suspense>
<Suspense fallback={<SkeletonB />}><DataB /></Suspense>
```

## کد جلسه
`src/` — صفحه با چند Suspense boundary.

## جمع‌بندی
Streaming = UX بهتر برای داده‌های کند. جلسهٔ بعد Caching.
