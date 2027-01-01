# راه‌حل تمرین‌های جلسهٔ ۱۴۳

## ۱. Build config

```ts
viteProductionConfig().minify === true;
viteProductionConfig().sourcemap === false;
viteProductionConfig().compression === 'brotli';
```

## ۲. Bundle analysis

```ts
const files = [
  { name: 'main.js', size: 200, type: 'js' },
  { name: 'style.css', size: 30, type: 'css' },
];
analyzeBundle(files).jsSize === 200;
analyzeBundle(files).cssSize === 30;
```

## ۳. Chunk recommendation

```ts
const chunks = recommendChunks(['src/main.tsx', 'node_modules/three/index.js']);
chunks.some(c => c.name === 'three') === true;
chunks.some(c => c.name === 'vendor') === true;
```

## ۴. Size targets

```ts
const analysis = { jsSize: 600, cssSize: 30, assetSize: 500, totalSize: 1130, ... };
checkBuildTargets(analysis).passed === false;
checkBuildTargets(analysis).failures[0].includes('JS');
```

## ۵. Custom config

```ts
// next.config.js
module.exports = {
  experimental: {
    optimizePackageImports: ['three', '@react-three/fiber'],
  },
  webpack: (config) => {
    config.optimization.splitChunks = {
      chunks: 'all',
      cacheGroups: {
        three: { test: /[\\/]node_modules[\\/]three[\\/]/, name: 'three' },
        vendor: { test: /[\\/]node_modules[\\/]/, name: 'vendor' },
      },
    };
    return config;
  },
};
```

## ۶. Asset optimization

```ts
ASSET_CHECKLIST.forEach(item => {
  // Verify each item is done
});
// Images → WebP, Textures → KTX2, Models → Draco
```

## ۷. CI build check

```bash
# package.json script
"build:check": "npm run build && node scripts/check-size.js"

// scripts/check-size.js
const analysis = analyzeBundle(distFiles);
const result = checkBuildTargets(analysis);
if (!result.passed) {
  console.error('Build too large:', result.failures);
  process.exit(1);
}
```

## ۸. Progressive loading

```ts
async function loadCriticalAssets() {
  // Load essential: model.glb, main textures
}

async function loadSecondaryAssets() {
  // Load non-critical: environment, extra textures
  // Use requestIdleCallback or IntersectionObserver
}
```
