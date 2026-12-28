# جلسهٔ ۴۸ — CDN Delivery و Caching

## اهداف

- CDN providers و selection.
- Cache headers برای different asset types.
- Preloading و lazy loading strategies.
- Service worker caching.

## پیش‌نیاز

جلسهٔ ۴۷ (naming/budgets), جلسهٔ ۹ (async loading)

## مدت

۱٫۵ ساعت

## تئوری

### CDN Providers

| Provider | Free | Best For |
|---|---|---|
| Cloudflare | ✅ | General, DDoS protection |
| AWS CloudFront | ❌ | AWS ecosystem |
| Fastly | ❌ | Real-time updates |
| jsDelivr | ✅ | npm/GitHub files |
| Vercel | ✅ | Next.js, edge functions |
| Netlify | ✅ | Static sites, JAMstack |

### Cache Headers

| Strategy | Header | Use For |
|---|---|---|
| Immutable | `max-age=31536000, immutable` | Hashed filenames |
| Long | `max-age=86400, stale-while-revalidate` | Versioned assets |
| Short | `max-age=3600` | Config files |
| No-cache | `no-cache, must-revalidate` | HTML, manifests |

### Delivery Strategy

```
Hero model → preload (high priority)
Environment → preload (high priority)
Textures → load with model
Animations → lazy load
Props → lazy load on demand
Audio → lazy load on interaction
```

### Service Worker

```ts
// Cache-first for assets
{ urlPattern: /\.(glb|gltf)$/, handler: "CacheFirst" }
// Stale-while-revalidate for code
{ urlPattern: /\.(js|css)$/, handler: "StaleWhileRevalidate" }
```

## کد مهم

```ts
// Preload critical assets
const links = generatePreloadLinks([
  { url: "/models/hero.glb", as: "fetch" },
  { url: "/env/hdri.ktx2", as: "image" },
]);

// CDN URL
const url = cdnUrl("origin.com", "models/hero.glb", "cloudflare");

// Cache headers (server config)
// nginx: add_header Cache-Control "public, max-age=31536000, immutable";
```

## اشتباهات رایج

- ❌ فراموش cache headers → repeat downloads.
- ❌ Immutable بدون hashed filenames → stale cache.
- ❌ Preload برای همه assets → bandwidth waste.
- ❌ Service worker بدون versioning → cache issues.

## Design Notes

- CDN برای global users — edge locations.
- Immutable caching برای hashed assets — best performance.
- Lazy loading برای non-critical — save bandwidth.
- Service worker برای offline — progressive enhancement.

## جمع‌بندی

- CDN = global edge delivery.
- Cache headers = browser caching strategy.
- Preload = critical path optimization.
- Service worker = offline + caching.

## جلسهٔ بعد

فاز ۵ — Blender for Web (جلسات ۴۹–۵۵).

## لینک‌ها

- جلسهٔ ۴۷ — naming/budgets
- جلسهٔ ۹ — async loading
- جلسهٔ ۲۶ — responsive/dpr
