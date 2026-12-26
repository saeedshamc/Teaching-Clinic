# جلسهٔ ۱۷۸ — LCP Fixes: Largest Contentful Paint Optimization

## اهداف یادگیری
- LCP چیست و چرا مهم است
- شناسایی LCP element
- Preload کردن LCP image
- Image format optimization (WebP/AVIF)
- CDN و server response optimization
- Render-blocking resources
- Practical fixes با code examples

## پیش‌نیازها
- session-177 (CWV overview)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — LCP چیست

LCP بزرگ‌ترین element قابل مشاهده در viewport را اندازه می‌گیرد — معمولاً image، video poster، یا large text block.

```
LCP = زمان تا رندر شدن بزرگ‌ترین element
Good: ≤ 2.5s | Needs improvement: 2.5-4s | Poor: > 4s
```

**LCP element candidates:**
- `<img>` — معمول‌ترین
- `<video poster>`
- Element با `background-image`
- Large text block (`<h1>`, `<p>` با font بزرگ)

## مبحث ۲ — شناسایی LCP Element

در DevTools:
1. Lighthouse → Performance → LCP element highlighted
2. Performance panel → LCP marker → see element
3. `PerformanceObserver` API → programmatic detection

```javascript
// Web Vitals library
import {onLCP} from 'web-vitals';
onLCP((metric) => {
  console.log('LCP:', metric.value, metric.attribution);
});
```

## مبحث ۳ — Fix ۱: Preload LCP Image

```html
<!-- Identify LCP image URL first -->
<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">
```

**نکته:** فقط LCP image را preload کنید — preload کردن چند image bandwidth را هدر می‌دهد.

## مبحث ۴ — Fix ۲: Image Format Optimization

| Format | Size vs JPEG | Browser Support |
|---|---|---|
| WebP | ~25% smaller | 97%+ |
| AVIF | ~40% smaller | 90%+ |
| JPEG XL | ~50% smaller | Limited |

```html
<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="Hero" width="1200" height="630" fetchpriority="high">
</picture>
```

## مبحث ۵ — Fix ۳: Server Response (TTFB)

TTFB بد → LCP بد. راه‌حل‌ها:
- CDN با edge caching
- Server-side caching (Redis, Varnish)
- Database query optimization
- HTTP/2 یا HTTP/3
- Reduce serverless cold starts

## مبحث ۶ — Fix ۴: Remove Render-Blocking Resources

```html
<!-- Bad: render-blocking -->
<link rel="stylesheet" href="all.css">
<script src="app.js"></script>

<!-- Good: non-blocking -->
<link rel="preload" as="style" href="all.css" onload="this.rel='stylesheet'">
<script src="app.js" defer></script>
```

## مبحث ۷ — Fix ۵: CSS Background → `<img>`

```html
<!-- Bad: CSS background not counted as LCP reliably -->
<div style="background-image: url(hero.jpg)"></div>

<!-- Good: <img> is proper LCP element -->
<img src="hero.jpg" alt="Hero" fetchpriority="high">
```

## مبحث ۸ — کد

`src/lcp_optimizer.py`:
- `LCPElement` — LCP element representation
- `ResourceInfo` — resource analysis
- `LCPOptimizer` — identify LCP, analyze resources, generate recommendations
- `LCPAnalyzer` — full analysis report
- `ImageOptimizer` — lazy load decisions, srcset, format savings

`src/test_lcp_optimizer.py` — ۱۱ تست.

## مبحث ۹ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| LCP image lazy loaded | `loading="lazy"` on LCP | Remove lazy from LCP image |
| Preload wrong image | Multiple preloads | Only preload actual LCP |
| LCP = text block | Large heading | Ensure font loads fast |
| TTFB bottleneck | Slow server | CDN + caching |
| Background image | CSS bg not LCP | Use `<img>` instead |

## کد
- LCP analyzer + image optimizer — ۱۱ تست پاس

## بهترین Practices
- [ ] Identify actual LCP element first
- [ ] Preload only LCP image with fetchpriority="high"
- [ ] Use WebP/AVIF with fallback
- [ ] Set explicit width/height
- [ ] Don't lazy load LCP image
- [ ] Optimize TTFB with CDN
- [ ] Remove render-blocking resources
- [ ] Use `<img>` not CSS background for LCP

## جمع‌بندی

LCP optimization techniques را آموختید — preload، image formats، CDN، و render-blocking fixes.

**جلسهٔ بعدی:** session-179 — INP & CLS Fixes

## لینک‌های مرتبط
- session-177 — CWV overview
- session-179 — INP/CLS fixes
- session-180 — image optimization
- session-182 — caching & CDN
