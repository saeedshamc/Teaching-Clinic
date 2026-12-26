# جلسهٔ ۱۶۷ — XML Sitemaps

## اهداف یادگیری
- XML sitemap structure و syntax
- Sitemap generation با Python
- Sitemap index برای سایت‌های بزرگ
- Sitemap validation
- Image sitemaps
- Sitemap best practices

## پیش‌نیازها
- session-166 (robots.txt)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — Sitemap Structure

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/page</loc>
    <lastmod>2024-01-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

**Limits:**
- حداکثر ۵۰,۰۰۰ URL در هر sitemap
- حداکثر ۵۰ MB uncompressed
- URL باید absolute باشد
- فقط canonical URLs

## مبحث ۲ — Sitemap Index

```xml
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://example.com/sitemap-1.xml</loc>
    <lastmod>2024-01-15</lastmod>
  </sitemap>
</sitemapindex>
```

برای سایت‌های >۵۰,۰۰۰ صفحه.

## مبحث ۳ — Image Sitemaps

```xml
<url>
  <loc>https://example.com/gallery</loc>
  <image:image>
    <image:loc>https://example.com/img1.jpg</image:loc>
    <image:title>Photo 1</image:title>
  </image:image>
</url>
```

## مبحث ۴ — کد

`src/sitemap.py`:
- `SitemapGenerator` — generate XML sitemap/index
- `SitemapParser` — parse sitemap XML
- `SitemapValidator` — validate for issues
- `SitemapIndexManager` — manage large sitemap sets

`src/test_sitemap.py` — ۱۰ تست.

## مبحث ۵ — Validation Rules

| Check | Severity |
|---|---|
| Invalid XML | Critical |
| Non-absolute URL | Critical |
| Duplicate URLs | Warning |
| Domain mismatch | Warning |
| Priority out of range | Warning |
| Invalid lastmod | Warning |
| Missing lastmod | Info |
| Too many URLs | Warning |

## مبحث ۶ — Best Practices

```
✓ Include only canonical, indexable URLs
✓ Update lastmod when content changes
✓ Submit to Google Search Console
✓ Reference in robots.txt: Sitemap: https://...
✓ Split large sitemaps (>50k URLs)
✓ Include image sitemaps for visual content
✗ Don't include noindex pages
✗ Don't include redirect URLs
✗ Don't include parameter-heavy URLs
```

## کد
- Generate/parse/validate sitemaps — ۱۰ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Sitemap not found | Wrong URL/path | Check robots.txt + GSC |
| Invalid XML | Bad generation | Validate XML syntax |
| Too many URLs | >50k in one file | Split into sitemap index |
| Stale lastmod | Not updated | Regenerate on content change |

## بهترین Practices
- [ ] Generate automatically on deploy
- [ ] Validate before submission
- [ ] Submit to Google Search Console
- [ ] Reference in robots.txt
- [ ] Include only canonical URLs
- [ ] Update lastmod regularly
- [ ] Split large sitemaps
- [ ] Monitor coverage in GSC

## جمع‌بندی

XML sitemap generation و management را آموختید — ابزار essential برای crawl discovery.

**جلسهٔ بعدی:** session-168 — Canonical Tags & Duplicate Content

## لینک‌های مرتبط
- session-166 — robots.txt
- session-169 — status codes & redirects
- session-186 — Next.js sitemaps
- session-188 — site migrations
