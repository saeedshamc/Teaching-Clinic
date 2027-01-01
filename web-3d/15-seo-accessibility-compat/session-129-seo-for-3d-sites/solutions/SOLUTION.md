# راه‌حل تمرین‌های جلسهٔ ۱۲۹

## ۱. SEO audit

```ts
auditSEO({ hasTitle: true, hasDescription: true, ..., pageWeight: 500, lcpElement: 'html' }).score === 100
```

## ۲. Meta tags

```ts
const tags = generateMetaTags({
  title: '3D Chair', description: 'Interactive viewer',
  image: '/chair.jpg', url: 'https://example.com/chair'
});
// شامل <title>, og:, twitter:, canonical
```

## ۳. Structured data

```ts
const ld = productStructuredData({
  name: 'Chair', description: '...', image: '...',
  price: 299, currency: 'USD', sku: 'CH-001'
});
// @type: 'Product', offers.price: 299
```

## ۴. Canvas fallback

```ts
const html = canvasFallback({
  title: 'Viewer', description: '...',
  items: [{ name: 'Red', description: 'Matte' }]
});
// شامل <noscript> و <ul> با items
```

## ۵. Poor SEO audit

```ts
const bad = auditSEO({
  hasTitle: false, hasDescription: false, hasSemanticHTML: false,
  pageWeight: 5000, lcpElement: 'canvas', ...allFalse
});
bad.score < 30;
bad.issues.length > 5;
```

## ۶. Preload strategy

```ts
preloadTags([
  { href: '/model.glb', as: 'fetch', type: 'model/gltf-binary' }, // critical
  { href: '/texture.ktx2', as: 'image' }, // secondary
]);
// GLB first (needed for 3D), texture second
```

## ۷. SSR for 3D

```tsx
// app/product/page.tsx (Next.js)
export default function ProductPage() {
  return (
    <main>
      <h1>3D Product</h1>
      <p>Description for SEO...</p>
      <ProductViewer /> {/* client component with 'use client' */}
    </main>
  );
}
```

## ۸. SEO scoring

```ts
function weightedScore(issues: { severity: 'critical' | 'warning' | 'info'; count: number }[]) {
  const weights = { critical: 15, warning: 8, info: 3 };
  return 100 - issues.reduce((s, i) => s + i.count * weights[i.severity], 0);
}
```
