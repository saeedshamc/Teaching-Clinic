# جلسهٔ ۱۲۵ — Compression & Runtime

## اهداف

- Draco/Meshopt برای geometry compression.
- KTX2/Basis برای texture compression.
- Brotli/gzip برای network.
- Streaming budget و decompression cost.

## پیش‌نیاز

جلسهٔ ۱۲۴ (geometry-texture-memory)

## مدت

۱ ساعت

## تئوری

### سه سطح Compression

| سطح | چه چیزی | Technique | Ratio |
|---|---|---|---|
| **Asset** | Geometry, textures | Draco, Meshopt, KTX2 | ۵-۱۰× |
| **Network** | JS, JSON, GLB | Brotli, gzip | ۳-۵× |
| **GPU** | Render target | — | — |

### Draco vs Meshopt

| | Draco | Meshopt |
|---|---|---|
| Ratio | بهتر (~۱۰×) | خوب (~۴×) |
| Decode speed | کندتر | سریع‌تر |
| Use case | Static assets | Runtime/procedural |

### KTX2/Basis

- GPU-native compressed texture.
- Transcode به ASTC (mobile) یا BC7 (desktop) در runtime.
- ۵-۱۰× smaller از PNG/JPEG.

### Streaming Budget

```
bandwidth = 10 Mbps
budget = 10 × 1024 × 1024 / 8 = 1.31 MB/s
```

یک GLB 5MB → ۴ ثانیه در 10Mbps.

## کد مهم

```ts
// Asset compression
const mesh = estimateDracoSize(originalBytes); // ~15%
const tex = estimateKTX2Size(1024, 1024, 'astc'); // ~1MB

// Network compression
const code = estimateNetworkCompression(bundleSize, 'brotli'); // ~22%

// Streaming
const budget = streamingBudget(10); // bytes/sec
const loadTime = assetSize / budget;
```

## اشتباهات رایج

- ❌ Draco برای dynamic geometry → decode overhead.
- ❌ KTX2 بدون transcoder → نمی‌شود استفاده کرد.
- ❌ PNG برای texture → ۱۰× بزرگ‌تر از KTX2.
- ❌ gzip به جای brotli → ۳۰٪ بزرگ‌تر.
- ❌ Ignoring streaming → user منتظر می‌ماند.

## Design Notes

- Draco = best ratio برای static.
- Meshopt = best speed برای dynamic.
- KTX2 = only way برای GPU texture compression.
- Brotli = always for web.
- Stream progressive → perceived performance.

## جمع‌بندی

- Draco/Meshopt = geometry.
- KTX2 = texture.
- Brotli = network.
- Streaming = bandwidth budget.
- Compression = ۵-۱۰× smaller.

## جلسهٔ بعد

جلسهٔ ۱۲۶ — GPU Profiling.

## لینک‌ها

- جلسهٔ ۱۲۴ — geometry-texture-memory
- جلسهٔ ۱۲۶ — gpu-profiling
- جلسهٔ ۱۲۵ — این جلسه
