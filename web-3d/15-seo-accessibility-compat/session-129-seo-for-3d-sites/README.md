# جلسهٔ ۱۲۹ — SEO for 3D Sites

## اهداف

- چرا canvas برای SEO مشکل است.
- HTML محتوای واقعی در کنار canvas.
- Structured data (JSON-LD) برای محصولات 3D.
- Meta tags, OG, canonical.
- LCP/INP با canvas سنگین.

## پیش‌نیاز

جلسهٔ ۱۲۸ (leaks-lazy-on-demand)

## مدت

۱ ساعت

## تئوری

### مشکل Canvas برای SEO

```html
<canvas id="scene"></canvas>
```

Google نمی‌تواند داخل canvas را بخواند. برای کاربرانی که JavaScript ندارند یا screen reader استفاده می‌کنند، هیچ محتوایی نیست.

### راه‌حل: Dual Content

```html
<!-- Semantic HTML for SEO/accessibility -->
<main>
  <h1>Interactive 3D Product Viewer</h1>
  <p>Explore our product in 3D...</p>
  <ul>
    <li>Feature 1</li>
    <li>Feature 2</li>
  </ul>
</main>

<!-- Canvas for interactive experience -->
<canvas id="scene" aria-label="3D product viewer"></canvas>

<!-- Fallback -->
<noscript>
  <p>This experience requires JavaScript. Product description: ...</p>
</noscript>
```

### Structured Data

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "3D Chair",
  "offers": { "@type": "Offer", "price": "299", "priceCurrency": "USD" }
}
```

### LCP با Canvas

Canvas معمولاً LCP است چون دیر render می‌شود. راه‌حل:
- یک `<img>` placeholder با همان ابعاد canvas → LCP سریع.
- یا HTML heading/text → LCP سریع.

### INP با Canvas

Canvas-heavy page ممکن است INP بدی داشته باشد (event handlers کند). راه‌حل:
- Interaction را debounce کنید.
- Event listener روی canvas را minimal نگه دارید.

## کد مهم

```ts
// Audit SEO
const result = auditSEO({
  hasTitle: true, hasDescription: true, hasSemanticHTML: true,
  pageWeight: 800, lcpElement: 'html', ...
});

// Generate meta tags
const tags = generateMetaTags({ title, description, image, url });

// JSON-LD
const ld = productStructuredData(product);
```

## اشتباهات رایج

- ❌ Canvas-only page → no SEO value.
- ❌ No fallback → accessibility fail.
- ❌ Heavy page → slow LCP.
- ❌ No structured data → missed rich snippets.
- ❌ Canvas LCP → poor Core Web Vitals.

## Design Notes

- HTML first, canvas enhancement.
- Semantic HTML = SEO + accessibility.
- Structured data = rich results.
- Preload critical assets.
- Fallback = progressive enhancement.

## جمع‌بندی

- Canvas = invisible to Google.
- HTML = SEO + a11y foundation.
- JSON-LD = rich snippets.
- LCP = use HTML/image, not canvas.
- INP = minimal event handlers.

## جلسهٔ بعد

جلسهٔ ۱۳۰ — Accessibility for 3D.

## لینک‌ها

- جلسهٔ ۱۲۸ — leaks-lazy-on-demand
- جلسهٔ 130 — accessibility-3d
- جلسهٔ ۱۲۹ — این جلسه
