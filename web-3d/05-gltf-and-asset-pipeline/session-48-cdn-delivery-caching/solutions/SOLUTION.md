# راه‌حل تمرین‌های جلسهٔ ۴۸

## ۱. CDN comparison

```ts
Object.entries(CDN_PROVIDERS).forEach(([key, p]) => {
  console.log(`${p.name}: free=${p.free}, locations=${p.edgeLocations}`);
});
```

## ۲. Cache headers

```ts
// Models: immutable (hashed)
// Config: no-cache
// Textures: long (versioned)
// HTML: no-cache
```

## ۳. Preload

```ts
const critical = [
  { url: "/models/hero.glb", as: "fetch" },
  { url: "/env/hdri.ktx2", as: "image" },
];
const lazy = [
  { url: "/models/props.glb", as: "fetch" },
];
```

## ۴. Service worker

```ts
const sw = serviceWorkerStrategy();
// Install: cache core assets
// Fetch: CacheFirst for models, SWR for code
```

## ۵. CDN config

```nginx
# nginx.conf
location ~* \.(glb|gltf|bin)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
location ~* \.(html|json)$ {
  expires 0;
  add_header Cache-Control "no-cache";
}
```

## 6. Lazy loading

```ts
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) loadModel(e.target.dataset.src);
  });
});
```

## ۷. Adaptive

```ts
const connection = navigator.connection;
const isSlow = connection?.effectiveType === "slow-2g";
const quality = isSlow ? "low" : "high";
```

## 8. Offline

```ts
// Service worker + IndexedDB
// Cache models on first visit
// Serve from cache when offline
```
