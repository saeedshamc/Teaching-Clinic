# راه‌حل تمرین‌های جلسهٔ ۱۴۴

## ۱. Asset types

```ts
ASSET_TYPES['.glb'].cacheStrategy === 'immutable';
ASSET_TYPES['.glb'].mimeType === 'model/gltf-binary';
```

## ۲. Cache headers

```ts
getCacheHeaders('/main.abc.js', true)['Cache-Control']
// → 'public, max-age=31536000, immutable'
```

## ۳. CDN URL

```ts
cdnUrl('/model.glb', 'https://cdn.com', 'v2')
// → 'https://cdn.com/model.glb?v=v2'
```

## ۴. Compression

```ts
estimateCompression(1000, 'brotli') === 220;
estimateCompression(1000, 'gzip') === 300;
// brotli < gzip
```

## ۵. Nginx config

```ts
NGINX_CONFIG.includes('glb'); // GLB location
NGINX_CONFIG.includes('gzip on'); // compression
NGINX_CONFIG.includes('brotli on');
```

## ۶. Cache strategy

```ts
recommendCacheStrategy('/main.abc.js', true) === 'immutable';
recommendCacheStrategy('/model.glb', false) === 'immutable';
recommendCacheStrategy('/index.html', false) === 'no-cache';
```

## ۷. CDN failover

```ts
async function loadWithFallback(url: string, cdnUrl: string) {
  try {
    return await fetch(cdnUrl);
  } catch {
    return await fetch(url); // origin fallback
  }
}
```

## ۸. Cache invalidation

```ts
// Hashed filenames = automatic invalidation
// Unhashed = manual purge or short TTL
function invalidateCache(assetPath: string) {
  // CDN purge API call
  // Or use versioned URLs: asset.glb?v=2
}
```
