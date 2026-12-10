# جلسه ۱۵ — Metadata پایه

## اهداف یادگیری
- `metadata` object و `generateMetadata` را export کنید.
- title, description, openGraph را تنظیم کنید.
- dynamic metadata برای صفحات dynamic بسازید.
- favicon و icon conventions را بشناسید.

## پیش‌نیازها
- جلسه ۱۴

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### Static Metadata
```tsx
// app/layout.tsx یا page.tsx
export const metadata = {
  title: "My App",
  description: "A Next.js app",
};
```

### Metadata API کامل
```tsx
export const metadata = {
  title: {
    default: "My App",
    template: "%s | My App",  // برای صفحات داخلی
  },
  description: "...",
  keywords: ["nextjs", "react"],
  authors: [{ name: "Ali" }],
  openGraph: {
    title: "My App",
    description: "...",
    url: "https://example.com",
    siteName: "My App",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "...",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};
```

### Dynamic — generateMetadata
```tsx
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [post.cover] },
  };
}
```

### title template
در layout: `title: { default: "My App", template: "%s | My App" }` → صفحه با `title: "Post"` می‌شود "Post | My App".

### Icons
```
app/
├── icon.png          # یا icon.svg
├── apple-icon.png
└── favicon.ico
```
یا در metadata: `icons: { icon: "/favicon.ico" }`.

## کد جلسه
`src/` — metadata استاتیک و داینامیک.

## جمع‌بندی
Metadata برای SEO و social sharing مهم است. جلسهٔ بعد DevTools.
