# جلسهٔ ۱۸۶ — Next.js Sitemaps & OG Images

## اهداف یادگیری
- Dynamic sitemap generation در Next.js
- Sitemap index برای large sites
- OG image generation با ImageResponse
- Dynamic OG images برای blog posts
- robots.ts و manifest.ts
- Next.js metadata files

## پیش‌نیازها
- session-185 (Next.js Metadata API)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Dynamic Sitemaps در Next.js

```typescript
// app/sitemap.ts
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  
  return [
    // Static pages
    { url: 'https://example.com', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: 'https://example.com/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    // Dynamic pages
    ...posts.map(post => ({
      url: `https://example.com/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}
```

Next.js automatically serves this at `/sitemap.xml`.

## مبحث ۲ — Multiple Sitemaps

برای large sites (>50K URLs per sitemap):

```typescript
// app/sitemap-pages.xml/route.ts
export async function GET() {
  return new Response(sitemapXml, { headers: { 'Content-Type': 'application/xml' } });
}

// app/sitemap-posts.xml/route.ts
export async function GET() {
  // Different sitemap for posts
}
```

یا با sitemap index:

```typescript
// app/sitemap.xml/route.ts
export async function GET() {
  const index = `<?xml version="1.0" encoding="UTF-8"?>
  <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <sitemap><loc>https://example.com/sitemap-pages.xml</loc></sitemap>
    <sitemap><loc>https://example.com/sitemap-posts.xml</loc></sitemap>
  </sitemapindex>`;
  return new Response(index, { headers: { 'Content-Type': 'application/xml' } });
}
```

## مبحث ۳ — OG Image Generation با ImageResponse

```typescript
// app/opengraph-image.tsx
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'My Page';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '60px',
      }}>
        <div style={{ fontSize: 48, fontWeight: 700, color: 'white' }}>
          My Page Title
        </div>
        <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.8)', marginTop: 20 }}>
          Page description here
        </div>
      </div>
    ),
    { ...size }
  );
}
```

Next.js serves this at `/opengraph-image` automatically.

## مبحث ۴ — Dynamic OG Images

```typescript
// app/blog/[slug]/opengraph-image.tsx
export default async function Image({ params }) {
  const post = await getPost(params.slug);
  
  return new ImageResponse(
    (
      <div style={{ /* ... */ }}>
        <div>{post.category}</div>
        <div>{post.title}</div>
        <div>{post.excerpt}</div>
      </div>
    ),
    { ...size }
  );
}
```

هر blog post gets unique OG image automatically.

## مبحث ۵ — robots.ts و manifest.ts

```typescript
// app/robots.ts
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] },
    sitemap: 'https://example.com/sitemap.xml',
  };
}

// app/manifest.ts
export default function manifest() {
  return {
    name: 'My App',
    short_name: 'MyApp',
    icons: [{ src: '/icon-192.png', sizes: '192x192' }],
  };
}
```

## مبحث ۶ — کد

`src/nextjs_sitemap_og.py`:
- `SitemapEntry`, `SitemapConfig` — sitemap generation
- `OGImageConfig` — OG image configuration
- `OGImageGenerator` — static/dynamic OG image routes
- `SitemapGenerator` — app sitemap, multiple sitemaps, index
- `MetadataFiles` — robots.ts, manifest.ts

`src/test_nextjs_sitemap_og.py` — ۸ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Sitemap too large | >50K URLs | Split into multiple sitemaps |
| OG image not showing | Wrong size/format | 1200x630, PNG/JPG |
| Dynamic OG fails | Edge runtime limits | Check ImageResponse API |
| Sitemap not found | Wrong file location | app/sitemap.ts not pages/ |
| robots.txt blocks | Wrong disallow | Check robots.ts rules |

## کد
- Sitemap + OG image generators — ۸ تست پاس

## بهترین Practices
- [ ] Dynamic sitemap from database
- [ ] Multiple sitemaps for large sites
- [ ] OG images 1200x630
- [ ] Dynamic OG images for blog posts
- [ ] Image sitemap for image-heavy sites
- [ ] robots.ts to control crawling
- [ ] manifest.ts for PWA
- [ ] Test sitemap in GSC

## جمع‌بندی

Next.js dynamic sitemaps و OG image generation را آموختید — sitemap.ts، ImageResponse، و metadata files.

**جلسهٔ بعدی:** session-187 — Multilingual SEO & RTL

## لینک‌های مرتبط
- session-185 — Next.js metadata
- session-167 — XML sitemaps
- session-187 — multilingual SEO
- session-194 — SEO audit report
