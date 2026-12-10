# جلسه ۲۷ — الگوهای Fetching در Server Components

## اهداف یادگیری
- `Promise.all` برای parallel fetching استفاده کنید.
- sequential vs parallel را تشخیص دهید.
- deduplication با React `cache()` را پیاده کنید.
- error handling در server fetching را یاد بگیرید.

## پیش‌نیازها
- جلسه ۲۶

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### Sequential — await پشت سر هم
```tsx
const user = await getUser(1);        // ۱۰۰ms
const posts = await getUserPosts(user.id); // ۱۰۰ms — منتظر user
// total: ۲۰۰ms
```

### Parallel — Promise.all
```tsx
const [user, posts] = await Promise.all([
  getUser(1),
  getPosts(),
]);
// total: ~۱۰۰ms (بیشترین)
```

### Mixed — وابستگی + parallel
```tsx
const user = await getUser(1); // باید اول
const [posts, comments] = await Promise.all([
  getUserPosts(user.id),
  getUserComments(user.id),
]);
```

### Deduplication با cache()
```ts
import { cache } from "react";

export const getUser = cache(async (id: number) => {
  return db.user.findUnique({ where: { id } });
});
// در page و layout هر دو صدا زده شود → فقط یک query
```

### Error handling
```tsx
try {
  const data = await getData();
} catch (error) {
  // در Server Component → error.tsx رندر می‌شود
  throw error; // به error boundary بسپارید
}
```
یا `notFound()` برای 404.

## کد جلسه
`src/` — الگوهای fetching مختلف.

## جمع‌بندی
Parallel برای سرعت، cache برای deduplication. جلسهٔ بعد Dynamic APIs.
