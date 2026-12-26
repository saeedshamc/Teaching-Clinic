# جلسهٔ ۱۷۳ — Structured Data Introduction

## اهداف یادگیری
- Schema.org چیست
- JSON-LD format
- Microdata vs RDFa vs JSON-LD
- Rich snippets و SERP features
- Schema validation
- Multiple schemas per page (@graph)

## پیش‌نیازها
- session-172 (on-page SEO)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Structured Data چیست

```
Without schema:  <h1>Python Guide</h1>
With schema:     Google understands this is an Article by John Doe, published 2024-01-15
                 → Rich snippet with author, date, image in SERP
```

**Benefit:** Rich results — stars, prices, FAQs, breadcrumbs in search results.

## مبحث ۲ — JSON-LD vs Microdata vs RDFa

| Format | Syntax | Best For |
|---|---|---|
| JSON-LD | `<script type="application/ld+json">` | Recommended — separate from HTML |
| Microdata | `itemscope`, `itemprop` attributes | Inline with HTML |
| RDFa | `vocab`, `typeof` attributes | Semantic web |

**Google recommends JSON-LD** — easiest to implement and maintain.

## مبحث ۳ — Common Schema Types

| Type | Use Case | SERP Feature |
|---|---|---|
| Article | Blog posts, news | Author, date, image |
| Product | E-commerce | Price, availability, rating |
| Organization | Company info | Logo, social links |
| BreadcrumbList | Navigation | Breadcrumb trail |
| FAQPage | Q&A content | Expandable FAQ |
| LocalBusiness | Local business | Address, hours, map |
| WebSite | Site info | Sitelinks searchbox |

## مبحث ۴ — JSON-LD Example

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Complete Python Guide",
  "author": {"@type": "Person", "name": "John Doe"},
  "datePublished": "2024-01-15",
  "image": "https://example.com/img.jpg"
}
</script>
```

## مبحث ۵ — کد

`src/schema.py`:
- `SchemaOrg` — base class برای همهٔ types
- `Article`, `Product`, `Organization`, `BreadcrumbList`, `FAQPage`, `LocalBusiness`, `WebSite` — specific types
- `SchemaBuilder` — convenience builders
- `SchemaValidator` — validate required/recommended fields
- `SchemaGraph` — combine multiple schemas + extract from HTML

`src/test_schema.py` — ۱۱ تست.

## مبحث ۶ — Validation Rules

| Check | Severity |
|---|---|
| Missing @context | Critical |
| Missing @type | Critical |
| Missing required fields | Critical |
| Missing recommended fields | Info |
| Invalid date format | Warning |
| Product missing price/currency | Critical |
| Breadcrumb wrong positions | Warning |

## مبحث ۷ — Testing

- **Google Rich Results Test** — https://search.google.com/test/rich-results
- **Schema.org Validator** — https://validator.schema.org
- **GSC Enhancements** — monitor rich result coverage

## کد
- Schema builders + validator + graph — ۱۱ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| No rich results | Invalid schema | Validate with Rich Results Test |
| Missing fields | Incomplete schema | Add required fields |
| Conflicting data | Schema ≠ visible content | Match schema to content |
| Multiple @type | Confusion | Use @graph for multiple types |

## بهترین Practices
- [ ] JSON-LD format (not microdata)
- [ ] Validate with Rich Results Test
- [ ] Match schema to visible content
- [ ] Include required + recommended fields
- [ ] Use @graph برای multiple types
- [ ] Update dateModified regularly
- [ ] Monitor in GSC Enhancements
- [ ] Don't mark up invisible content

## جمع‌بندی

Structured data و JSON-LD را آموختید — Schema.org برای rich results در SERP.

**جلسهٔ بعدی:** session-174 — Schema: Article & Product

## لینک‌های مرتبط
- session-172 — on-page SEO
- session-194 — SEO audit report
- session-176 — BreadcrumbList schema
