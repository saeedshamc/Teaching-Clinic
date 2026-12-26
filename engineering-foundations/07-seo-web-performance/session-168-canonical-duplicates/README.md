# جلسهٔ ۱۶۸ — Canonical Tags & Duplicate Content

## اهداف یادگیری
- Canonical URL چیست و چرا مهم است
- Duplicate content problems
- Canonical tag implementation
- hreflang برای multilingual
- Duplicate detection (parameters, trailing slash, protocol, www)
- Canonical strategy recommendations

## پیش‌نیازها
- session-165 (on-page SEO)، 167 (sitemaps)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Canonical URL

```
Problem: Same content at multiple URLs
  /page
  /page/
  /page?utm_source=x
  /page?id=1&sort=asc
  http://example.com/page
  https://www.example.com/page

Solution: <link rel="canonical" href="https://example.com/page">
```

**Why:** Google chooses one version to index — canonical tells it which.

## مبحث ۲ — Canonical Rules

| Rule | Explanation |
|---|---|
| Self-referencing | Every page should have canonical to itself |
| Absolute URL | Use full URL, not relative |
| HTTPS | Canonical should be HTTPS version |
| Consistent | Same canonical across all duplicates |
| Not for pagination | Paginated pages have own canonicals |
| Not for syndicated | Syndicated content → canonical to original |

## مبحث ۳ — Duplicate Content Types

| Type | Example | Solution |
|---|---|---|
| Parameter | `?sort=asc` vs `?sort=desc` | Canonical to base URL |
| Trailing slash | `/page` vs `/page/` | Redirect to one version |
| Protocol | `http://` vs `https://` | Redirect HTTP→HTTPS |
| WWW | `www.` vs non-www | Redirect to one version |
| Case | `/Page` vs `/page` | Consistent case |
| Session IDs | `?sessionid=abc` | Canonical without params |

## مبحث ۴ — hreflang

```html
<link rel="alternate" hreflang="en" href="https://example.com/en/page">
<link rel="alternate" hreflang="fa" href="https://example.com/fa/page">
<link rel="alternate" hreflang="x-default" href="https://example.com/page">
```

**Rules:**
- Reciprocal links (each page links to all others)
- Include self-referencing hreflang
- `x-default` for fallback
- Use ISO 639-1 language codes

## مبحث ۵ — کد

`src/canonical.py`:
- `CanonicalExtractor` — extract canonical + hreflang
- `CanonicalValidator` — check canonical implementation
- `DuplicateContentDetector` — find duplicate patterns
- `CanonicalStrategy` — recommendations

`src/test_canonical.py` — ۱۳ تست.

## مبحث ۶ — Common Mistakes

| Mistake | Impact | Fix |
|---|---|---|
| Missing canonical | Google picks wrong version | Add self-referencing |
| Canonical to different page | Wrong page indexed | Fix canonical URL |
| Multiple canonicals | Conflicting signals | Keep only one |
| Canonical + noindex | Conflicting | Use one method only |
| Canonical in body | Not in <head> | Move to <head> |
| Relative canonical | May not resolve | Use absolute URL |

## کد
- Canonical extraction + validation + duplicate detection — ۱۳ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Wrong page indexed | Canonical to wrong URL | Fix canonical |
| Duplicate content | No canonical/redirect | Add canonical |
| Split signals | Multiple versions live | Redirect + canonical |
| Lost rankings | Canonical to weaker page | Canonical to strongest |

## بهترین Practices
- [ ] Self-referencing canonical on every page
- [ ] Absolute HTTPS URLs
- [ ] One canonical per page
- [ ] Canonical in <head>
- [ ] Redirect duplicates (301)
- [ ] hreflang برای multilingual
- [ ] Consistent www/non-www
- [ ] Test with GSC URL Inspection

## جمع‌بندی

Canonical tags و duplicate content management را آموختید — signal consolidation برای SEO.

**جلسهٔ بعدی:** session-169 — Status Codes & Redirects

## لینک‌های مرتبط
- session-167 — XML sitemaps
- session-170 — pagination & faceted nav
- session-187 — multilingual SEO
- session-188 — site migrations
