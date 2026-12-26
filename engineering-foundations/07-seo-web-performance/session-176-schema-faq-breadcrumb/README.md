# جلسهٔ ۱۷۶ — Schema: FAQ, Breadcrumb, HowTo, Video & Event

## اهداف یادگیری
- FAQPage schema برای Q&A content
- BreadcrumbList برای navigation trail
- HowTo برای step-by-step guides
- VideoObject برای video SEO
- Event schema برای event pages
- Validators برای هر type

## پیش‌نیازها
- session-175 (entity schema)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — FAQPage Schema

```json
{
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is Python?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Python is a programming language..."
    }
  }]
}
```

**نکتهٔ مهم (2024):** Google از August 2023 فقط FAQ rich result را برای **authoritative government and health websites** نشان می‌دهد. برای بقیه سایت‌ها schema هنوز مفید است ولی rich result در SERP نمی‌گیرید.

## مبحث ۲ — BreadcrumbList

```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/"},
    {"@type": "ListItem", "position": 2, "name": "Products", "item": "https://example.com/products"},
    {"@type": "ListItem", "position": 3, "name": "Phone", "item": "https://example.com/products/phone"}
  ]
}
```

در SERP به‌صورت `Home > Products > Phone` نمایش داده می‌شود — جایگزین URL خام.

## مبحث ۳ — HowTo Schema

برای راهنماهای گام‌به‌گام — گوگل HowTo rich result با steps قابل expand نشان می‌دهد.

فیلدهای کلیدی:
- `step` — آرایه‌ای از HowToStep با position
- `totalTime` — ISO 8601 duration (PT30M = 30 دقیقه)
- `supply` — مواد لازم
- `tool` — ابزار لازم
- `estimatedCost` — هزینه تخمینی

## مبحث ۴ — VideoObject Schema

برای ویدیوها — گوگل video rich result با thumbnail و duration نشان می‌دهد.

```json
{
  "@type": "VideoObject",
  "name": "Python Tutorial",
  "description": "Learn Python",
  "thumbnailUrl": "https://example.com/thumb.jpg",
  "uploadDate": "2024-01-15T10:00:00+00:00",
  "duration": "PT10M30S",
  "contentUrl": "https://example.com/video.mp4"
}
```

## مبحث ۵ — Event Schema

برای event pages — گوگل event rich result با تاریخ، مکان و بلیط نشان می‌دهد.

فیلدهای کلیدی:
- `startDate`/`endDate` — ISO 8601 با timezone
- `location` — Place با address
- `eventStatus` — EventScheduled, EventCancelled, etc.
- `eventAttendanceMode` — Offline, Online, Mixed
- `offers` — قیمت بلیط
- `organizer`/`performer` — برگزارکننده و اجراکنندگان

## مبحث ۶ — کد

`src/schema_types.py`:
- `FAQPageSchema`, `BreadcrumbListSchema`, `HowToSchema`, `VideoObjectSchema`, `EventSchema`
- `FAQValidator`, `BreadcrumbValidator`, `HowToValidator`, `VideoObjectValidator`, `EventValidator`
- `SchemaValidator` — unified dispatch برای همه types

`src/test_schema_types.py` — ۹ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| No FAQ rich result | Site not government/health | Still use schema for SEO |
| Breadcrumb positions wrong | Non-consecutive | Must be 1,2,3... |
| Video not indexed | Missing thumbnailUrl | Add required fields |
| Event not showing | Missing startDate/location | Add all required fields |
| HowTo steps broken | Missing position/text | Validate with SchemaValidator |

## کد
- ۵ schema types + validators — ۹ تست پاس

## بهترین Practices
- [ ] FAQ فقط برای محتوای واقعی Q&A
- [ ] Breadcrumb positions consecutive از ۱
- [ ] HowTo steps با position و text
- [ ] VideoObject با thumbnailUrl و uploadDate
- [ ] Event با startDate ISO 8601 + timezone
- [ ] Validate همه با SchemaValidator
- [ ] Match schema با visible content

## جمع‌بندی

FAQ، Breadcrumb، HowTo، Video و Event schema را با validators کامل پیاده کردید.

**جلسهٔ بعدی:** session-177 — Core Web Vitals Overview

## لینک‌های مرتبط
- session-173 — structured data intro
- session-178 — LCP fixes
- session-179 — INP/CLS fixes
