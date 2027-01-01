# جلسهٔ ۱۴۴ — CDN, Caching & Compression

## اهداف

- Cache headers برای asset types.
- CDN strategy برای 3D assets.
- Compression (gzip/brotli).
- Nginx configuration.
- Immutable caching برای hashed files.

## پیش‌نیاز

جلسهٔ ۱۴۳ (production-builds)

## مدت

۱ ساعت

## تئوری

### Cache Strategies

| Strategy | Use Case | Header |
|---|---|---|
| **Immutable** | Hashed files, GLB, KTX2 | `max-age=31536000, immutable` |
| **Revalidate** | JS, CSS (unhashed) | `max-age=0, must-revalidate` |
| **No-cache** | HTML | `no-cache, must-revalidate` |
| **Short** | API responses | `max-age=3600` |

### 3D Asset Delivery

```
User → CDN Edge → Origin (if miss)
         ↓
    Cached GLB/KTX2 (immutable)
```

GLB و KTX2 = immutable چون rarely تغییر می‌کنند. Hashed JS/CSS = immutable چون filename changes with content.

### Compression

| Algorithm | Ratio | Speed | Use |
|---|---|---|---|
| Brotli | ~22% | Slower | Best for text (JS, CSS, JSON) |
| Gzip | ~30% | Faster | Fallback |
| None | 100% | — | Binary (GLB, KTX2, images) |

### Nginx Config

```nginx
# 3D assets — long cache
location ~* \.(glb|gltf|ktx2|bin)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}

# Compression
gzip on;
brotli on;
```

## کد مهم

```ts
// Get cache headers
const headers = getCacheHeaders('/model.glb', false);
// → { 'Cache-Control': 'public, max-age=31536000, immutable' }

// CDN URL
const url = cdnUrl('/models/chair.glb', 'https://cdn.example.com', 'v1');

// Check CDN benefit
shouldUseCDN(assetType, fileSize); // > 10KB = worth it
```

## اشتباهات رایج

- ❌ Cache HTML → stale content.
- ❌ No immutable برای hashed → re-download.
- ❌ No compression → slow load.
- ❌ CDN برای small files → overhead.
- ❌ No CORS headers → cross-origin fail.

## Design Notes

- Immutable = trust the hash.
- CDN = edge caching.
- Brotli = best compression.
- Binary = no compression needed.
- Measure = cache hit ratio.

## جمع‌بندی

- Immutable = hashed/3D assets.
- Revalidate = unhashed code.
- No-cache = HTML.
- Brotli = text compression.
- CDN = edge delivery.

## جلسهٔ بعد

جلسهٔ ۱۴۵ — CI/CD & Monitoring (آخر فاز ۱۱).

## لینک‌ها

- جلسهٔ ۱۴۳ — production-builds
- جلسهٔ ۱۴۵ — cicd-monitoring
- جلسهٔ ۱۴۴ — این جلسه
