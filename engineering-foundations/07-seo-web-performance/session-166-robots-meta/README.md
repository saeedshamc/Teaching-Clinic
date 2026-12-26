# جلسهٔ ۱۶۶ — Robots.txt & Meta Robots

## اهداف یادگیری
- robots.txt syntax و semantics
- User-agent specific rules
- Allow vs Disallow (longest match wins)
- Meta robots directives
- X-Robots-Tag header
- Sitemap declaration در robots.txt

## پیش‌نیازها
- session-165 (search engines 101)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — robots.txt Syntax

```
User-agent: *              # Applies to all crawlers
Disallow: /admin/          # Block /admin/ paths
Allow: /admin/public/      # But allow public part
Crawl-delay: 10            # Wait 10 seconds between requests
Sitemap: https://example.com/sitemap.xml
```

**Rules:**
- Longest matching path wins (Allow vs Disallow)
- `Disallow:` (empty) = allow all
- `Disallow: /` = block entire site
- Case-sensitive paths
- `*` wildcard, `$` end-of-URL anchor

## مبحث ۲ — Meta Robots Directives

```html
<meta name="robots" content="noindex,nofollow">
<meta name="robots" content="index,follow,max-snippet:150">
<meta name="robots" content="noarchive,nosnippet">
```

| Directive | Effect |
|---|---|
| `index` / `noindex` | Allow/block indexing |
| `follow` / `nofollow` | Follow/block links |
| `none` | Equivalent to noindex,nofollow |
| `noarchive` | Don't cache in search results |
| `nosnippet` | Don't show text snippet |
| `max-snippet:N` | Limit snippet to N chars |
| `max-image-preview` | Control image preview size |

## مبحث ۳ — X-Robots-Tag Header

```
X-Robots-Tag: noindex
X-Robots-Tag: noindex, nofollow
X-Robots-Tag: googlebot: noindex  # Agent-specific
```

**Use case:** Non-HTML resources (PDFs, images, API responses).

## مبحث ۴ — کد

`src/robots.py`:
- `RobotsParser` — parse robots.txt با rules و sitemaps
- `RobotsGenerator` — generate robots.txt
- `MetaRobots` — parse/generate meta directives
- `XRobotsTag` — HTTP header tools
- `RobotsValidator` — find issues

`src/test_robots.py` — ۹ تست.

## مبحث ۵ — Common Mistakes

| Mistake | Impact | Fix |
|---|---|---|
| `Disallow: /` | Entire site blocked | Remove or fix |
| Blocking CSS/JS | Rendering issues | Allow `/static/`, `/assets/` |
| No sitemap | Slower discovery | Add Sitemap directive |
| `noindex` on important pages | Not in search | Remove noindex |
| Blocking staging | Dev site indexed | Disallow staging subdomain |

## کد
- robots.txt parser + meta robots + X-Robots-Tag — ۹ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Site not indexed | Disallow: / | Fix robots.txt |
| Pages not found | No sitemap | Add Sitemap directive |
| Duplicate snippets | no nosnippet | Add meta directives |
| Private pages indexed | Missing noindex | Add noindex meta |

## بهترین Practices
- [ ] Test robots.txt با Google Search Console
- [ ] Don't block CSS/JS files
- [ ] Declare sitemap in robots.txt
- [ ] Use meta robots for page-level control
- [ ] Use X-Robots-Tag for non-HTML resources
- [ ] `noindex` برای staging/dev environments
- [ ] Review robots.txt regularly

## جمع‌بندی

robots.txt و meta robots directives را آموختید — کنترل crawler access و indexability.

**جلسهٔ بعدی:** session-167 — XML Sitemaps

## لینک‌های مرتبط
- session-165 — search engines 101
- session-169 — status codes & redirects
- session-186 — Next.js sitemaps
