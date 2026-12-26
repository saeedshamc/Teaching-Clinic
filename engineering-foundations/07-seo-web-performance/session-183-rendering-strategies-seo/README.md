# جلسهٔ ۱۸۳ — Rendering Strategies & SEO

## اهداف یادگیری
- SSR, SSG, ISR, CSR — تفاوت‌ها
- SEO impact هر strategy
- Performance tradeoffs
- Next.js rendering methods
- انتخاب strategy مناسب
- Hydration و SEO

## پیش‌نیازها
- session-182 (caching & CDN)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Rendering Strategies Overview

| Strategy | HTML | JS Required | TTFB | SEO | Use Case |
|---|---|---|---|---|---|
| **SSR** | Full content | For hydration | 100-500ms | Excellent | Dynamic, personalized |
| **SSG** | Full content | For hydration | 10-50ms | Excellent | Static content |
| **ISR** | Full content | For hydration | 10-50ms + revalidate | Excellent | Periodic updates |
| **CSR** | Empty shell | Required | 50-200ms | Poor | SPAs, dashboards |

## مبحث ۲ — SSR (Server-Side Rendering)

```
Request → Server renders HTML → Client receives full HTML → Hydrate
```

**مزایا:** Full content in HTML, excellent SEO, fast TTFB for dynamic
**معایب:** Server load, slower than SSG, complex caching

## مبحث ۳ — SSG (Static Site Generation)

```
Build time → Generate all HTML → Deploy → CDN serves static files
```

**مزایا:** Fastest, cheapest, best SEO, CDN-friendly
**معایب:** Rebuild for changes, not for dynamic content

## مبحث ۴ — ISR (Incremental Static Regeneration)

```
Build → Static HTML → CDN → Revalidate after N seconds → Regenerate in background
```

```javascript
// Next.js ISR
export async function getStaticProps() {
  const data = await fetchData();
  return {
    props: { data },
    revalidate: 60,  // Revalidate every 60 seconds
  };
}
```

**Best of both worlds:** Static performance + dynamic freshness.

## مبحث ۵ — CSR (Client-Side Rendering)

```
Request → Empty HTML → JS loads → JS renders content → User sees content
```

**مزایا:** SPA-like, fast navigation, low server load
**معایب:** Poor SEO, slow initial load, requires JS

## مبحث ۶ — SEO Impact

| Strategy | Content in HTML | Crawlability | Indexing |
|---|---|---|---|
| SSR | ✅ Yes | Excellent | Immediate |
| SSG | ✅ Yes | Excellent | Immediate |
| ISR | ✅ Yes | Excellent | Immediate |
| CSR | ❌ No | Poor | Delayed (JS rendering) |

**Google can render JS** but it's slower and less reliable than server-rendered HTML.

## مبحث ۷ — کد

`src/rendering.py`:
- `RenderingStrategy` enum — SSR, SSG, ISR, CSR, SSG_ON_DEMAND
- `RenderingConfig` — strategy configuration
- `PageMetrics` — performance/SEO metrics
- `RenderingAnalyzer` — recommend strategy, compare, SEO/performance impact
- `NextJSConfig` — generate Next.js rendering configs

`src/test_rendering.py` — ۱۱ تست.

## مبحث ۸ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Poor SEO | CSR for content pages | Use SSR/SSG/ISR |
| Slow TTFB | SSR without caching | Add CDN + caching |
| Stale content | SSG without revalidation | Use ISR |
| Build time long | SSG for many pages | ISR or on-demand |
| Hydration mismatch | SSR/CSR mismatch | Ensure consistent rendering |

## کد
- Rendering strategy analyzer + Next.js configs — ۱۱ تست پاس

## بهترین Practices
- [ ] SSG برای static content (blogs, docs)
- [ ] ISR برای periodic updates (news, e-commerce)
- [ ] SSR برای dynamic/personalized
- [ ] CSR فقط برای apps (dashboards)
- [ ] Avoid CSR for SEO-critical pages
- [ ] Use ISR fallback for new pages
- [ ] Monitor revalidation frequency
- [ ] Ensure content in initial HTML for SEO

## جمع‌بندی

Rendering strategies (SSR, SSG, ISR, CSR) و SEO/performance tradeoffs را آموختید.

**جلسهٔ بعدی:** session-184 — JavaScript SEO & Hydration

## لینک‌های مرتبط
- session-183 — rendering strategies
- session-184 — JavaScript SEO
- session-185 — Next.js Metadata API
- session-192 — performance budgets
