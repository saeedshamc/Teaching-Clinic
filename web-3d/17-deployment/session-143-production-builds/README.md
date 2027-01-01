# جلسهٔ ۱۴۳ — Production Builds

## اهداف

- Vite/Next.js production configuration.
- Bundle analysis و code splitting.
- Asset optimization.
- Size targets و budgets.
- Build checklist.

## پیش‌نیاز

جلسهٔ ۱۴۲ (applied-domains-review)

## مدت

۱ ساعت

## تئوری

### Production Build Checklist

- [ ] Minification (terser/esbuild)
- [ ] Tree shaking
- [ ] Code splitting
- [ ] Compression (brotli)
- [ ] Sourcemaps off (or separate)
- [ ] Asset optimization

### Vite Production Config

```ts
export default defineConfig({
  build: {
    target: 'es2020',
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
});
```

### Code Splitting

```ts
// Dynamic import for heavy modules
const ThreeScene = lazy(() => import('./ThreeScene'));

// Manual chunks for vendor libs
manualChunks: {
  three: ['three'],
  vendor: ['react', 'react-dom'],
}
```

### Bundle Analysis

```ts
const analysis = analyzeBundle(files);
// → { jsSize, cssSize, assetSize, chunks, warnings }
```

### Size Targets

| Metric | Target |
|---|---|
| JS | < 500KB |
| CSS | < 50KB |
| Total | < 2MB |
| Assets | < 5MB |

## کد مهم

```ts
// Analyze build
const analysis = analyzeBundle(buildFiles);
const targets = checkBuildTargets(analysis);
if (!targets.passed) console.log(targets.failures);

// Recommend chunks
const chunks = recommendChunks(entryPoints);
```

## اشتباهات رایج

- ❌ Sourcemaps in production → exposed code.
- ❌ No code splitting → huge initial bundle.
- ❌ No compression → slow load.
- ❌ Unoptimized assets → huge downloads.
- ❌ No size targets → unbounded growth.

## Design Notes

- Smaller = faster.
- Split = parallel loading.
- Compress = less bandwidth.
- Lazy = on-demand.
- Measure = know your sizes.

## جمع‌بندی

- Production = minified + compressed + split.
- Analysis = measure everything.
- Targets = enforce budgets.
- Assets = optimize aggressively.
- Checklist = don't forget steps.

## جلسهٔ بعد

جلسهٔ ۱۴۴ — CDN, Caching & Compression.

## لینک‌ها

- جلسهٔ ۱۴۲ — applied-domains-review
- جلسهٔ ۱۴۴ — cdn-caching-compression
- جلسهٔ ۱۴۳ — این جلسه
