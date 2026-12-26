# جلسهٔ ۱۷۲ — On-Page SEO Elements

## اهداف یادگیری
- Title tag optimization
- Meta description best practices
- Heading hierarchy (H1-H6)
- Content quality signals
- Image SEO (alt, lazy loading)
- Internal/external linking
- Technical elements (canonical, OG tags)
- UX factors (viewport, mobile)

## پیش‌نیازها
- session-165 (SEO intro)، 171 (site architecture)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — On-Page Checklist

| Element | Weight | Best Practice |
|---|---|---|
| Title tag | High | ۳۰–۶۰ کاراکتر، keyword first |
| Meta description | High | ۱۵۰–۱۶۰ کاراکتر، CTA |
| H1 | High | دقیقاً یک، descriptive |
| Headings | Medium | H1→H2→H3 بدون skip |
| Content | High | >300 words، valuable |
| Images | Medium | Alt text + lazy loading |
| Internal links | Medium | ≥3 per page |
| Canonical | Medium | Self-referencing |
| Mobile | High | Viewport + responsive |

## مبحث ۲ — Title Tag

```html
<!-- Good -->
<title>Python Programming Guide for Beginners | Example.com</title>

<!-- Bad -->
<title>Home</title>
<title>Welcome to our website - we have many products and services for you</title>
```

**Formula:** `[Primary Keyword] - [Secondary Keyword] | [Brand]`

## مبحث ۳ — Heading Hierarchy

```
H1: Main topic (one per page)
  H2: Major sections
    H3: Subsections
      H4: Details
```

**Rules:**
- No skipped levels (H1→H3 بدون H2 = bad)
- Descriptive, keyword-rich
- Not too long (<۷۰ کاراکتر)

## مبحث ۴ — Content Quality

```
✓ Word count > 300 (thin content penalty)
✓ Short paragraphs (<150 words)
✓ Lists for scannability
✓ Bold/italic for emphasis
✓ Internal links to related content
✓ Fresh, original content
✗ Keyword stuffing
✗ Duplicate content
✗ Thin/auto-generated content
```

## مبحث ۵ — کد

`src/onpage.py`:
- `OnPageAnalyzer` — comprehensive scoring (8 categories)
- `ContentOptimizer` — keyword density, readability
- Grade calculation (A-F)

`src/test_onpage.py` — ۱۳ تست.

## مبحث ۶ — Scoring Breakdown

| Category | Max Points | Checks |
|---|---|---|
| Title | 15 | Length, presence, word count |
| Meta description | 10 | Length, CTA |
| Headings | 15 | H1 count, hierarchy, length |
| Content | 20 | Word count, paragraphs, lists |
| Images | 10 | Alt text, lazy loading, WebP |
| Links | 10 | Internal count, nofollow |
| Technical | 10 | Canonical, robots, OG tags |
| UX | 10 | Viewport, mobile, forms |

## کد
- On-page scoring + content optimization — ۱۳ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Low score | Missing elements | Add title, meta, H1 |
| Thin content | <300 words | Expand content |
| Bad headings | Multiple H1, skips | Fix hierarchy |
| Image issues | No alt, no lazy | Add attributes |

## بهترین Practices
- [ ] Title ۳۰–۶۰ کاراکتر
- [ ] Meta description ۱۵۰–۱۶۰ کاراکتر
- [ ] دقیقاً یک H1
- [ ] Heading hierarchy بدون skip
- [ ] >300 words content
- [ ] Alt text برای تصاویر
- [ ] Lazy loading برای images
- [ ] Internal links ≥3
- [ ] Viewport meta tag
- [ ] Open Graph tags

## جمع‌بندی

On-page SEO elements را آموختید — عناصر کلیدی که Google در ranking استفاده می‌کند.

**جلسهٔ بعدی:** session-173 — Structured Data Introduction

## لینک‌های مرتبط
- session-165 — search engines 101
- session-171 — site architecture
- session-173 — structured data
- session-185 — Next.js Metadata API
