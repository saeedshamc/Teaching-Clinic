# جلسه ۶۶ — JSON-LD Structured Data

## اهداف یادگیری
- JSON-LD را در Server Component اضافه کنید.
- Schema.org types را بشناسید.
- rich snippets را برای SEO بهبود دهید.

## پیش‌نیازها
- جلسه ۶۵

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### JSON-LD چیست؟
داده‌های ساختاریافته در `<script type="application/ld+json">` — به Google می‌گوید محتوای صفحه چیست.

### استفاده در Next.js
```tsx
export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "My Article",
    author: { "@type": "Person", name: "Author" },
    datePublished: "2024-01-01",
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1>My Article</h1>
    </article>
  );
}
```

### انواع رایج
- `Article`, `BlogPosting`
- `Product` (با price, availability)
- `Organization`
- `FAQPage`
- `BreadcrumbList`

### تست
Google Rich Results Test — https://search.google.com/test/rich-results

## کد جلسه
`src/` — JSON-LD برای article و product.

## جمع‌بندی
JSON-LD = rich snippets در SERP. جلسهٔ بعد Core Web Vitals.
