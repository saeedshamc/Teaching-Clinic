# جلسه ۶۵ — sitemap و robots.txt

## اهداف یادگیری
- sitemap.ts و robots.ts را بسازید.
- dynamic sitemap با داده‌های DB تولید کنید.
- robots.txt را تنظیم کنید.

## پیش‌نیازها
- جلسه ۶۴

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### sitemap.ts
```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://example.com", lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: "https://example.com/about", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];
}
```

### Dynamic sitemap
```ts
export default async function sitemap() {
  const posts = await prisma.post.findMany({ select: { id: true, updatedAt: true } });
  return [
    ...posts.map((p) => ({ url: `https://example.com/posts/${p.id}`, lastModified: p.updatedAt })),
  ];
}
```

### robots.ts
```ts
// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: "https://example.com/sitemap.xml",
  };
}
```

## کد جلسه
`src/` — sitemap + robots.

## جمع‌بندی
sitemap و robots برای crawler ها. جلسهٔ بعد JSON-LD.
