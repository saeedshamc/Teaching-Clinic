---
title: "SEO با Metadata API"
date: "2025-03-01"
category: "SEO"
tags: ["seo", "metadata"]
excerpt: "چطور metadata را برای هر صفحه بهینه کنیم؟"
---

## Metadata API

```tsx
export const metadata: Metadata = {
  title: "عنوان صفحه",
  description: "توضیحات",
  openGraph: { images: ["/og.png"] },
};
```

## Dynamic Metadata

```tsx
export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return { title: post.title };
}
```

## sitemap و robots

Next.js به‌صورت خودکار `app/sitemap.ts` و `app/robots.ts` را به route تبدیل می‌کند.

## JSON-LD

برای structured data از `<script type="application/ld+json">` استفاده کنید.
