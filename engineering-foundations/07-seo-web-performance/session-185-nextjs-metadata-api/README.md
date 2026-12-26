# جلسهٔ ۱۸۵ — Next.js Metadata API

## اهداف یادگیری
- Next.js Metadata API برای SEO
- `metadata` و `generateMetadata`
- Open Graph و Twitter Cards
- Dynamic metadata برای pages
- robots.txt و sitemap generation
- OG images

## پیش‌نیازها
- session-184 (JavaScript SEO)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Next.js Metadata API چیست

Next.js 13.2+ Metadata API برای SEO metadata بدون manual `<head>` management:

```typescript
// app/layout.tsx or app/page.tsx
export const metadata = {
  title: 'My Page',
  description: 'Page description',
};
```

Next.js automatically generates `<title>`, `<meta>`, `<link>` tags.

## مبحث ۲ — Basic Metadata

```typescript
export const metadata = {
  title: 'My Page',
  description: 'Page description for SEO',
  keywords: ['keyword1', 'keyword2'],
  authors: [{ name: 'John Doe' }],
  creator: 'John Doe',
  publisher: 'My Company',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://example.com/page',
    languages: {
      'en-US': 'https://example.com/en/page',
      'fa-IR': 'https://example.com/fa/page',
    },
  },
  openGraph: {
    title: 'My Page',
    description: 'Page description',
    url: 'https://example.com/page',
    siteName: 'My Site',
    images: [{ url: 'https://example.com/og.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'My Page',
    description: 'Page description',
    images: ['https://example.com/og.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  manifest: '/manifest.json',
  verification: {
    google: 'google-site-verification-code',
  },
};
```

## مبحث ۳ — Dynamic Metadata با generateMetadata

```typescript
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}
```

`generateMetadata` runs on server for each request — perfect for dynamic content.

## مبحث ۴ — Article Metadata

```typescript
export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      section: post.category,
      tags: post.tags,
    },
  };
}
```

## مبحث ۵ — robots.txt و sitemap

```typescript
// app/robots.ts
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: 'https://example.com/sitemap.xml',
  };
}

// app/sitemap.ts
export default async function sitemap() {
  const posts = await getAllPosts();
  return posts.map(post => ({
    url: `https://example.com/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
}
```

## مبحث ۶ — کد

`src/nextjs_metadata.py`:
- `OpenGraphData`, `TwitterCardData` — social metadata
- `MetadataConfig` — Next.js metadata configuration
- `MetadataGenerator` — generate page/article/product metadata, robots.txt, sitemap.xml

`src/test_nextjs_metadata.py` — ۸ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Metadata not updated | Static metadata for dynamic pages | Use generateMetadata |
| OG image missing | No image in metadata | Add images array |
| Wrong canonical | Multiple canonicals | Set alternates.canonical |
| No sitemap | Missing sitemap.ts | Add app/sitemap.ts |
| robots.txt blocked | Wrong disallow rules | Check robots.ts config |

## کد
- Metadata generator برای Next.js — ۸ تست پاس

## بهترین Practices
- [ ] Use generateMetadata for dynamic pages
- [ ] OG images 1200x630 for all pages
- [ ] Twitter card summary_large_image
- [ ] Canonical URLs for all pages
- [ ] Sitemap with all important pages
- [ ] robots.txt to block admin/api
- [ ] Article metadata for blog posts
- [ ] Product metadata for e-commerce

## جمع‌بندی

Next.js Metadata API برای SEO را آموختید — metadata، generateMetadata، OG/Twitter cards، robots.txt و sitemap.

**جلسهٔ بعدی:** session-186 — Next.js Sitemaps & OG Images

## لینک‌های مرتبط
- session-184 — JavaScript SEO
- session-186 — Next.js sitemaps/OG
- session-167 — XML sitemaps
- session-194 — SEO audit report
