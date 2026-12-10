# جلسه ۶۹ — Bundle Analysis و Cache Strategy

## اهداف یادگیری
- bundle را تحلیل کنید.
- code splitting را بهینه کنید.
- caching strategies را تنظیم کنید.

## پیش‌نیازها
- جلسه ۶۸

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Bundle Analysis
```bash
npm install @next/bundle-analyzer
npx next build --analyze
```
یا `ANALYZE=true npm run build`.

### Code Splitting
```tsx
const Heavy = dynamic(() => import("@/components/Heavy"), { ssr: false });
```
- `next/dynamic` برای client-only یا lazy
- route-based splitting خودکار در App Router

### Caching
```ts
// fetch caching
fetch(url, { next: { revalidate: 60 } }); // ISR 60s
fetch(url, { cache: "no-store" }); // dynamic
fetch(url, { next: { tags: ["posts"] } }); // tag-based
```

### revalidateTag
```ts
"use server";
import { revalidateTag } from "next/cache";
export async function updatePost() {
  await prisma.post.update(...);
  revalidateTag("posts");
}
```

## کد جلسه
`src/` — dynamic import + cache.

## جمع‌بندی
Bundle + cache = performance. جلسهٔ بعد Capstone SEO/Perf.
