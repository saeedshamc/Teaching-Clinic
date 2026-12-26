# جلسهٔ ۱۷۰ — Pagination & Faceted Navigation

## اهداف یادگیری
- Pagination SEO strategies
- rel=next/prev (deprecated ولی هنوز مرتبط)
- Faceted navigation problems
- Crawl budget management
- Index/noindex decisions برای filtered views
- Pagination implementation patterns

## پیش‌نیازها
- session-168 (canonical)، 169 (redirects)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Pagination Strategies

| Strategy | Canonical | Index | Best For |
|---|---|---|---|
| Self-canonical | Each page → itself | All pages | Standard approach |
| Page 1 canonical | All → page 1 | Page 1 only | Consolidate equity |
| Noindex paginated | Self + noindex | Page 1 only | Clean index |
| Load more / infinite | Self | Varies | UX-focused |

## مبحث ۲ — rel=next/prev

```html
<!-- Page 2 -->
<link rel="prev" href="https://example.com/products">
<link rel="next" href="https://example.com/products?page=3">
```

**نکته:** Google دیگر از rel=next/prev برای indexing استفاده نمی‌کند (2019)، ولی هنوز برای understanding structure مفید است.

## مبحث ۳ — Faceted Navigation Problem

```
E-commerce site:
  /products?category=electronics&brand=apple&price=100-500&sort=price_asc

Combinations: 10 categories × 50 brands × 10 price ranges × 4 sorts = 20,000 URLs
→ Crawl budget explosion
→ Thin/duplicate content
→ Index bloat
```

**Solution:**
- Index only high-value facets (category, brand)
- `noindex` برای sort/filter/price
- Canonical برای filtered views → base category
- Block crawl waste در robots.txt

## مبحث ۴ — کد

`src/pagination.py`:
- `PaginationParser` — parse/build paginated URLs
- `PaginationSEO` — strategy recommendations + rel links
- `FacetedNavAnalyzer` — facet analysis + indexability
- `PaginationValidator` — HTML validation

`src/test_pagination.py` — ۱۰ تست.

## مبحث ۵ — Implementation Examples

```html
<!-- Paginated page 2 -->
<link rel="canonical" href="https://example.com/products?page=2">
<link rel="prev" href="https://example.com/products">
<link rel="next" href="https://example.com/products?page=3">

<!-- Filtered view (noindex) -->
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="https://example.com/products">
```

## مبحث ۶ — Common Mistakes

| Mistake | Impact | Fix |
|---|---|---|
| All facets indexable | Crawl explosion | noindex filtered views |
| Canonical to page 1 | Deep pages lost | Self-canonical + noindex |
| No pagination links | Orphan pages | Add rel=next/prev |
| Infinite scroll without fallback | Content not indexed | Add paginated URLs |
| Sort parameters indexed | Duplicate content | noindex sort views |

## کد
- Pagination parsing + SEO strategy + facet analysis — ۱۰ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Crawl budget waste | Facet explosion | Limit indexable facets |
| Duplicate content | Filtered views indexed | Canonical/noindex |
| Lost deep pages | Canonical to page 1 | Self-canonical |
| Orphan pages | No pagination links | rel=next/prev |

## بهترین Practices
- [ ] Self-canonical برای paginated pages
- [ ] rel=next/prev link tags
- [ ] noindex برای sort/filter views
- [ ] Canonical برای filtered → base category
- [ ] Limit indexable facet combinations
- [ ] Infinite scroll + paginated fallback
- [ ] Monitor crawl stats in GSC
- [ ] Test pagination indexing

## جمع‌بندی

Pagination و faceted navigation SEO را آموختید — مدیریت crawl budget و index quality.

**جلسهٔ بعدی:** session-171 — Site Architecture & Internal Linking

## لینک‌های مرتبط
- session-168 — canonical tags
- session-169 — status codes & redirects
- session-194 — SEO audit report
