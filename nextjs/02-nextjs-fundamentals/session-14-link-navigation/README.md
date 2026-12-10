# جلسه ۱۴ — Link و Navigation

## اهداف یادگیری
- `next/link` را به‌جای `<a>` استفاده کنید.
- programmatic navigation با `useRouter` و `redirect` را بشناسید.
- `usePathname` و `useSearchParams` را در Client Componentها ببینید.
- Loading states و prefetching را درک کنید.

## پیش‌نیازها
- جلسه ۱۳

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### چرا next/link؟
- `<a href>` صفحه را کامل reload می‌کند (SPA-like نیست)
- `<Link>` client-side navigation می‌کند — سریع‌تر، state حفظ می‌شود
- prefetching خودکار در viewport

```tsx
import Link from "next/link";

<Link href="/about">About</Link>
<Link href={`/blog/${post.slug}`}>Read</Link>
```

### Dynamic href
```tsx
<Link href={`/products/${id}`}>Product {id}</Link>
```

### useRouter — programmatic
```tsx
"use client";
import { useRouter } from "next/navigation";

function SaveButton() {
  const router = useRouter();
  const handleSave = async () => {
    await save();
    router.push("/dashboard");   // navigate
    router.refresh();            // re-fetch server components
  };
  return <button onClick={handleSave}>Save</button>;
}
```

### redirect در Server Component
```tsx
import { redirect } from "next/navigation";

export default function OldPage() {
  redirect("/new-page"); // 307 temporary
}
```

### usePathname / useSearchParams
```tsx
"use client";
import { usePathname, useSearchParams } from "next/navigation";

function Breadcrumbs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return <p>Current: {pathname}?{searchParams}</p>;
}
```
`useSearchParams` نیاز به `<Suspense>` boundary دارد.

## کد جلسه
`src/` — ناوبری با Link و router.

## جمع‌بندی
Link برای UX بهتر و SEO (crawler friendly) است. جلسهٔ بعد Metadata.
