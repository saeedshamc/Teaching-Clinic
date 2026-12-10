# جلسه ۲۶ — Caching و Revalidation

## اهداف یادگیری
- Request Memoization، Data Cache، Full Route Cache، Router Cache را بشناسید.
- `fetch` options (`cache`, `next.revalidate`, `next.tags`) را تنظیم کنید.
- `revalidatePath` و `revalidateTag` را استفاده کنید.
- تغییرات Next 15 در caching پیش‌فرض را درک کنید.

## پیش‌نیازها
- جلسه ۲۵

## مدت زمان پیشنهادی
۹۰ دقیقه

## توضیح تئوری

### چهار لایهٔ Cache در Next.js
1. **Request Memoization** — React `cache()` — در یک request، fetch تکراری حذف می‌شود
2. **Data Cache** — fetch responses — بین requests
3. **Full Route Cache** — کل rendered route — در build/ISR
4. **Router Cache** — client-side navigation — در مرورگر

### Next 15 تغییر مهم
```ts
// Next 14: fetch پیش‌فرض cache می‌شد
// Next 15: fetch پیش‌فرض cache نمی‌شود!
fetch(url)                          // no-store (dynamic)
fetch(url, { cache: "force-cache" }) // cache کن
```

### fetch options
```ts
// Cache for 1 hour
fetch(url, { next: { revalidate: 3600 } });

// Cache forever until revalidateTag
fetch(url, { next: { tags: ["posts"] } });

// Never cache
fetch(url, { cache: "no-store" });
```

### On-demand Revalidation
```ts
import { revalidatePath, revalidateTag } from "next/cache";

// در Server Action یا Route Handler
revalidatePath("/blog");        // revalidate کل path
revalidateTag("posts");         // revalidate همهٔ fetch با tag "posts"
```

### React cache() — deduplication
```ts
import { cache } from "react";

export const getUser = cache(async (id: number) => {
  return db.user.findUnique({ where: { id } });
});
// چند بار صدا زده شود در یک request → فقط یک بار fetch
```

## کد جلسه
`src/` — fetch با cache options و revalidation.

## جمع‌بندی
Caching = سرعت؛ revalidation = تازگی. تعادل مهم است. جلسهٔ بعد Fetching Patterns.
