# جلسهٔ ۱۷۵ — Schema: Organization, LocalBusiness & WebSite

## اهداف یادگیری
- Organization schema برای Knowledge Graph
- LocalBusiness برای local SEO
- WebSite schema و sitelinks search box
- WebPage و ProfilePage schema
- @graph برای چند schema در یک صفحه
- Entity validation برای rich results

## پیش‌نیازها
- session-174 (schema article/product)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Entity Schema مهم است

Google از structured data برای ساخت **Knowledge Graph** استفاده می‌کند — آن باکس اطلاعات سمت راست SERP که دربارهٔ شرکت/شخص/مکان نشان می‌دهد.

```
Search "Tech Corp" → Google shows Knowledge Panel
  Logo, description, social links, founding date
  ← همه از Organization schema می‌آید
```

## مبحث ۲ — Organization Schema

```json
{
  "@type": "Organization",
  "name": "Tech Corp",
  "url": "https://techcorp.example.com",
  "logo": {"@type": "ImageObject", "url": "https://.../logo.png"},
  "sameAs": [
    "https://twitter.com/techcorp",
    "https://linkedin.com/company/techcorp",
    "https://facebook.com/techcorp"
  ],
  "foundingDate": "2015-03-15",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "telephone": "+1-555-1234",
    "email": "support@techcorp.example.com"
  }
}
```

**نکته:** `sameAs` باید به پروفایل‌های رسمی و تأییدشده لینک دهد — نه هر لینکی.

## مبحث ۳ — LocalBusiness Schema

برای کسب‌وکارهای فیزیکی — گوگل از این برای Google Business Profile و local pack استفاده می‌کند.

فیلدهای کلیدی:
- `address` (PostalAddress) — آدرس کامل
- `geo` (GeoCoordinates) — lat/long دقیق
- `openingHours` — ساعات کاری به فرمت schema.org
- `telephone` — تلفن با کد کشور
- `priceRange` — $, $$, $$$, $$$$
- `servesCuisine` — برای رستوران‌ها
- `aggregateRating` — امتیاز مشتریان

## مبحث ۴ — WebSite Schema و Sitelinks Search Box

```json
{
  "@type": "WebSite",
  "name": "Tech Blog",
  "url": "https://techblog.example.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://techblog.example.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

این SearchAction باکس جستجو در بالای نتایج گوگل را فعال می‌کند (sitelinks search box).

## مبحث ۵ — @graph Pattern

به‌جای چند `<script>` جداگانه، همه را در یک `@graph` بگذارید:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {"@type": "Organization", ...},
    {"@type": "WebSite", ...},
    {"@type": "WebPage", ...}
  ]
}
```

مزیت: تمیزتر، یک context، و ارتباط بین entityها با `@id` قابل تعریف است.

## مبحث ۶ — کد

`src/entity_schema.py`:
- `OrganizationSchema`, `LocalBusinessSchema`, `WebSiteSchema`, `WebPageSchema`, `ProfilePageSchema`
- `PostalAddress`, `GeoCoordinates`, `ContactPoint`, `ImageObject`, `SearchAction`
- `EntityValidator` — validation برای هر type
- `SchemaGraph` — build + validate @graph

`src/test_entity_schema.py` — ۹ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| No Knowledge Panel | Missing/invalid Organization schema | Add logo, sameAs, name |
| Wrong business info | Schema ≠ Google Business Profile | Match exact data |
| No sitelinks search box | Missing SearchAction | Add WebSite schema |
| Duplicate entities | Missing @id links | Use @id for references |
| Invalid geo | Wrong coordinates | Use precise lat/long |

## کد
- Entity schemas + validators + @graph builder — ۹ تست پاس

## بهترین Practices
- [ ] Organization schema در homepage
- [ ] LocalBusiness فقط برای physical locations
- [ ] sameAs فقط پروفایل‌های واقعی
- [ ] Match schema با Google Business Profile
- [ ] Use @graph برای multi-entity pages
- [ ] Validate با Rich Results Test
- [ ] Update openingHours به‌روز

## جمع‌بندی

Organization، LocalBusiness، WebSite و entity-level schema را پیاده کردید — پایهٔ Knowledge Graph و local SEO.

**جلسهٔ بعدی:** session-176 — Schema: FAQ, Breadcrumb & Validation

## لینک‌های مرتبط
- session-173 — structured data intro
- session-174 — article/product schema
- session-184 — local SEO (Phase 11)
