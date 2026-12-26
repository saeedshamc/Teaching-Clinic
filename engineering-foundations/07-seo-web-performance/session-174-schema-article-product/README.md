# جلسهٔ ۱۷۴ — Schema: Article, Product & Business

## اهداف یادگیری
- Schema کامل Article برای blog/news
- Schema کامل Product برای e-commerce
- BreadcrumbList و FAQPage
- LocalBusiness برای local SEO
- Validation برای Google rich result eligibility
- Real-world schema patterns

## پیش‌نیازها
- session-173 (structured data intro)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Article Schema Deep Dive

Google برای Article rich result این فیلدها را می‌خواهد:

| Field | Required | Purpose |
|---|---|---|
| `headline` | ✅ | Title در SERP |
| `image` | ✅ | Thumbnail در SERP |
| `datePublished` | ✅ | Publication date |
| `author` | ✅ | Byline (Person یا Organization) |
| `publisher` | Recommended | Logo در SERP |
| `dateModified` | Recommended | Freshness signal |
| `articleSection` | Optional | Category breadcrumb |
| `wordCount` | Optional | Content length hint |

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Complete Python Guide",
  "author": {"@type": "Person", "name": "John Doe"},
  "publisher": {
    "@type": "Organization",
    "name": "Tech Blog",
    "logo": {"@type": "ImageObject", "url": "https://example.com/logo.png"}
  },
  "datePublished": "2024-01-15T08:00:00+03:30",
  "dateModified": "2024-06-20T10:30:00+03:30"
}
```

## مبحث ۲ — Product Schema برای E-commerce

Google Shopping rich result:

| Field | Required | Purpose |
|---|---|---|
| `name` | ✅ | Product name |
| `image` | ✅ | Product photo |
| `offers` | ✅ | Price, availability |
| `offers.price` | ✅ | Numeric price |
| `offers.priceCurrency` | ✅ | ISO 4217 (USD, IRR, ...) |
| `offers.availability` | ✅ | InStock, OutOfStock, ... |
| `aggregateRating` | Recommended | Star rating در SERP |
| `review` | Recommended | Individual reviews |
| `sku`/`gtin`/`mpn` | Recommended | Product identifiers |

**نکتهٔ مهم:** `aggregateRating` و `review` فقط وقتی مجاز است که rating واقعاً روی صفحه قابل مشاهده باشد — self-serving reviews مجازات می‌شود.

## مبحث ۳ — BreadcrumbList

```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/"},
    {"@type": "ListItem", "position": 2, "name": "Products", "item": "https://example.com/products"},
    {"@type": "ListItem", "position": 3, "name": "Mouse", "item": "https://example.com/products/mouse"}
  ]
}
```

Position باید consecutive و از ۱ شروع شود.

## مبحث ۴ — FAQPage

مناسب برای Q&A content — FAQ در SERP قابل expand شدن است. **هشدار:** Google از August 2023 فقط FAQ rich result را برای authoritative government/health sites نشان می‌دهد؛ برای بقیه schema هنوز مفید است ولی rich result نمی‌گیرید.

## مبحث ۵ — LocalBusiness

برای local SEO — آدرس، تلفن، ساعات کاری، مختصات جغرافیایی، `priceRange`، `sameAs` (لینک‌های شبکه‌های اجتماعی).

## مبحث ۶ — کد

`src/article_product.py`:
- `Person`, `Organization` — actor types
- `ArticleSchema`, `ProductSchema`, `BreadcrumbSchema`, `FAQSchema`, `LocalBusinessSchema`
- `Offer`, `Review`, `AggregateRating` — nested types
- `ArticleValidator`, `ProductValidator` — Google requirement checks
- `SchemaReport` — status: valid / needs_improvement / invalid + rich_result_eligible

`src/test_article_product.py` — ۸ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| No stars in SERP | Missing aggregateRating | Add rating + reviewCount |
| No price in SERP | Missing offers.price | Add Offer object |
| Schema mismatch | Schema ≠ visible content | Match data exactly |
| Invalid date | Wrong format | ISO 8601 (`YYYY-MM-DD`) |
| Relative image URL | Not absolute | Use full https URL |

## کد
- Complete schema builders + validators — ۸ تست پاس

## بهترین Practices
- [ ] Match schema to visible content exactly
- [ ] Validate با Google Rich Results Test
- [ ] Absolute URLs برای image/url fields
- [ ] ISO 8601 برای dates
- [ ] priceCurrency معتبر ISO 4217
- [ ] aggregateRating فقط با review واقعی
- [ ] Breadcrumb positions از ۱ consecutive
- [ ] Monitor در GSC → Enhancements

## جمع‌بندی

Schemaهای کامل Article، Product، Breadcrumb، FAQ و LocalBusiness را با validation rules گوگل پیاده کردید.

**جلسهٔ بعدی:** session-175 — Organization & WebSite Schema

## لینک‌های مرتبط
- session-173 — structured data intro
- session-194 — SEO audit report
- session-184 — local SEO
