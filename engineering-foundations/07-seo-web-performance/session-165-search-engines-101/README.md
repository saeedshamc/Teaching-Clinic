# جلسهٔ ۱۶۵ — Search Engines 101

## اهداف یادگیری
- موتورهای جستجو چگونه کار می‌کنند (crawl → index → rank)
- Googlebot و سایر crawlerها
- HTML parsing برای SEO analysis
- Page analysis (title, meta, headings, links)
- SEO audit اولیه
- Indexability چک کردن

## پیش‌نیازها
- HTML/CSS پایه، مفاهیم HTTP

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چگونگی کار موتور جستجو

```
1. CRAWL: Googlebot صفحات را می‌خزد (robots.txt را رعایت می‌کند)
2. INDEX: محتوای صفحه را ذخیره و در index قرار می‌دهد
3. RANK: بر اساس صدها signal محتوای مرتبط را رتبه‌بندی می‌کند
```

**نکته:** اگر صفحه crawl نشود → index نمی‌شود → rank نمی‌گیرد. `robots.txt` مهم است.

## مبحث ۲ — On-Page Elements

| Element | Purpose | Best Practice |
|---|---|---|
| `<title>` | عنوان در SERP | ۳۰–۶۰ کاراکتر، شامل keyword |
| `meta description` | توضیح در SERP | ۱۵۰–۱۶۰ کاراکتر |
| `<h1>` | عنوان اصلی صفحه | دقیقاً یک H1 |
| Canonical | جلوگیری از duplicate | self-referencing URL |
| Robots meta | کنترل index | `noindex` برای صفحات خصوصی |
| Alt text | Accessibility + SEO | توصیفی برای تصاویر |

## مبحث ۳ — کد

`src/crawler.py`:
- `HTMLParser` — استخراج title, meta, H1, canonical, links, images
- `Crawler` — شبیه‌سازی crawler با queue
- `RobotsChecker` — robots.txt parser + allow/disallow
- `SEOAuditor` — یافتن SEO issues
- `IndexabilityChecker` — بررسی indexability

`src/test_crawler.py` — ۱۲ تست.

## مبحث ۴ — Indexability Factors

```
✓ HTTP 200 status
✓ No noindex in meta robots or X-Robots-Tag
✓ Not blocked by robots.txt
✓ Canonical points to itself
✗ 404/500 status → not indexed
✗ noindex meta → not indexed
✗ robots.txt disallow → not crawled
```

## مبحث ۵ — Common SEO Mistakes

| Mistake | Impact | Fix |
|---|---|---|
| Missing title | No snippet in SERP | Add descriptive title |
| No meta description | Auto-generated snippet | Write compelling description |
| Multiple H1 | Confused hierarchy | One H1 per page |
| Thin content | Low quality signal | Add substantive content |
| Missing alt text | Accessibility + image SEO | Add descriptive alt |
| No canonical | Duplicate content | Self-referencing canonical |

## کد
- HTML parsing + SEO audit + indexability — ۱۲ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Page not indexed | robots.txt block | Check robots.txt |
| Duplicate content | no canonical | Add canonical tag |
| Low CTR | bad title/description | Optimize snippets |
| Thin content | <300 words | Add quality content |

## بهترین Practices
- [ ] Title ۳۰–۶۰ کاراکتر با keyword
- [ ] Meta description ۱۵۰–۱۶۰ کاراکتر
- [ ] دقیقاً یک H1 در هر صفحه
- [ ] Canonical self-referencing
- [ ] Alt text برای همهٔ تصاویر
- [ ] Internal linking ≥ ۳ لینک
- [ ] HTTPS برای همهٔ صفحات
- [ ] Mobile-friendly

## جمع‌بندی

مبانی موتورهای جستجو و on-page SEO را آموختید — crawl، index، rank و عناصر کلیدی صفحه.

**جلسهٔ بعدی:** session-166 — Robots.txt & Meta Robots

## لینک‌های مرتبط
- session-93 — HTTP headers
- session-169 — status codes & redirects
- session-185 — Next.js Metadata API
