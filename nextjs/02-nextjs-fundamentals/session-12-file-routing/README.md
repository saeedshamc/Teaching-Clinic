# جلسه ۱۲ — File-based Routing

## اهداف یادگیری
- mapping بین فایل و URL را درک کنید.
- Dynamic segments `[param]` را بسازید.
- Catch-all `[...slug]` و optional `[[...slug]]` را بشناسید.
- Route groups `(group)` را بفهمید.

## پیش‌نیازها
- جلسه ۱۱

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### mapping ساده
| فایل | URL |
|---|---|
| `app/page.tsx` | `/` |
| `app/about/page.tsx` | `/about` |
| `app/blog/page.tsx` | `/blog` |
| `app/blog/[slug]/page.tsx` | `/blog/anything` |

### Dynamic Segments
```tsx
// app/blog/[slug]/page.tsx
export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <h1>Post: {slug}</h1>;
}
```
در Next 15 `params` یک Promise است — باید `await` کنید.

### Catch-all
```tsx
// app/docs/[...slug]/page.tsx → /docs/a/b/c
export default async function Doc({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return <p>Path: {slug.join("/")}</p>;
}
```

### Optional catch-all
```tsx
// app/shop/[[...slug]]/page.tsx → /shop و /shop/a/b هر دو match
```

### Route Groups
```
app/
├── (marketing)/
│   ├── layout.tsx    # layout مخصوص marketing
│   ├── page.tsx      # /
│   └── about/page.tsx
└── (shop)/
    ├── layout.tsx
    └── products/page.tsx
```
`(marketing)` و `(shop)` در URL ظاهر نمی‌شوند — فقط برای سازماندهی layout.

### Parallel Routes (@folder)
```
app/
├── @analytics/        # slot
├── @team/
├── layout.tsx         # { children, analytics, team }
└── page.tsx
```

## کد جلسه
`src/` — چند route با dynamic و catch-all.

## جمع‌بندی
فایل = URL. جلسهٔ بعد Layoutها.
