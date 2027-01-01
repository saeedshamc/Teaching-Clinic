# راه‌حل تمرین‌های جلسهٔ ۱۲۵

## ۱. Draco size

```ts
estimateDracoSize(5 * 1024 * 1024) ≈ 5 * 0.15 = 750KB
```

## ۲. KTX2 size

```ts
estimateKTX2Size(2048, 2048, 'astc') = 2048 * 2048 * 1 = 4MB
```

## ۳. Total savings

```ts
const geos = [{ original: 5e6, compressed: 750e3 }, ...];
const texs = [{ original: 20e6, compressed: 5e6 }, ...];
totalAssetSize(geos, texs).savings // ~75%
```

## ۴. Streaming time

```ts
const budget = streamingBudget(5); // 5 * 1024 * 1024 / 8 = 655KB/s
const time = 2 * 1024 * 1024 / budget; // ~3.2 seconds
```

## ۵. Draco vs Meshopt

```ts
draco = estimateDracoSize(10e6);   // 1.5MB, slower decode
meshopt = estimateMeshoptSize(10e6); // 2.5MB, faster decode
// Draco = smaller, Meshopt = faster
```

## ۶. Brotli vs gzip

```ts
const js = 500 * 1024;
estimateNetworkCompression(js, 'brotli').compressedSize // ~110KB
estimateNetworkCompression(js, 'gzip').compressedSize  // ~150KB
// Brotli ~27% smaller
```

## ۷. Progressive streaming

```ts
async function progressiveLoad(url: string) {
  const low = await loadKTX2(`${url}-low.ktx2`);  // fast
  display(low);
  const high = await loadKTX2(`${url}-high.ktx2`); // better
  display(high);
}
```

## ۸. Adaptive compression

```ts
function adaptiveCompression(bandwidth: number) {
  if (bandwidth < 2) return 'draco-aggressive'; // max compression
  if (bandwidth < 10) return 'draco';           // balanced
  return 'meshopt';                              // speed priority
}
```
