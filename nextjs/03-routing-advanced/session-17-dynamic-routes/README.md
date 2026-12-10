# جلسه ۱۷ — Dynamic Routes (عمیق)

## اهداف یادگیری
- دادهٔ واقعی را با `params` بخوانید.
- `generateStaticParams` برای SSG بسازید.
- `notFound()` و `redirect()` را در صفحات dynamic استفاده کنید.
- چند سطح dynamic route را ترکیب کنید.

## پیش‌نیازها
- جلسه ۱۶

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### خواندن params
```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <article>{post.title}</article>;
}
```

### generateStaticParams — SSG
```tsx
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(p => ({ slug: p.slug }));
}
```
در build، Next برای هر slug یک HTML static می‌سازد. با `dynamicParams = false` فقط همین‌ها مجازند؛ `true` (default) برای slug جدید CSR می‌کند.

### notFound و redirect
```tsx
import { notFound, redirect } from "next/navigation";

if (!post) notFound();        // رندر not-found.tsx با 404
if (post.draft) redirect("/login"); // redirect
```

### چند سطح
```
app/shop/[category]/[product]/page.tsx → /shop/electronics/phone-123
```

### params در layout
layout هم params می‌گیرد ولی فقط segment خودش را دارد.

## کد جلسه
`src/` — blog با static params و dynamic fallback.

## جمع‌بندی
Dynamic routes + SSG = صفحات سریع و SEO-friendly. جلسهٔ بعد Route Groups.
