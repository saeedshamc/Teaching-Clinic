# جلسه ۶۴ — Metadata API پیشرفته

## اهداف یادگیری
- Metadata API را در layout و page استفاده کنید.
- Open Graph و Twitter cards تنظیم کنید.
- dynamic metadata با generateMetadata بنویسید.

## پیش‌نیازها
- جلسه ۶۳

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Metadata در layout
```tsx
export const metadata: Metadata = {
  title: "My App",
  description: "Description",
  openGraph: { title: "...", description: "...", images: ["/og.jpg"] },
};
```

### generateMetadata (dynamic)
```tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPost(params.id);
  return { title: post.title, description: post.excerpt };
}
```

### Template و default
```tsx
export const metadata = {
  title: { default: "My App", template: "%s | My App" },
};
```

### Icons و manifest
```tsx
icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" }
manifest: "/manifest.json"
```

## کد جلسه
`src/` — metadata با OG.

## جمع‌بندی
Metadata = SEO پایه. جلسهٔ بعد sitemap و robots.
