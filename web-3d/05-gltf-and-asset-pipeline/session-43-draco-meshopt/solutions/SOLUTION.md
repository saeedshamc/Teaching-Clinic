# راه‌حل تمرین‌های جلسهٔ ۴۳

## ۱. Comparison

```ts
const methods = ["none", "draco", "meshopt", "quantize"];
for (const m of methods) {
  const size = estimateCompressedSize(originalSize, m);
  console.log(`${m}: ${size} bytes`);
}
```

## ۲. Draco setup

```ts
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
loader.setDRACOLoader(dracoLoader);
```

## ۳. Levels

```ts
// gltfpack -i model.glb -o out.glb -cc 0  // fast
// gltfpack -i model.glb -o out.glb -cc 10 // small
```

## ۴. Quantization

```ts
const bits = quantizationBits("high"); // 20 bits position
// vs quantizationBits("low") // 14 bits
```

## ۵. Pipeline

```bash
# 1. Simplify
gltf-transform simplify input.glb output.glb --ratio 0.5 --error 0.001
# 2. Quantize
gltf-transform quantize output.glb --quantize-position 16
# 3. Compress
gltfpack -i output.glb -o final.glb -cc
```

## ۶. Meshopt

```ts
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
loader.setMeshoptDecoder(MeshoptDecoder);
```

## ۷. Adaptive

```ts
const isMobile = /Android|iPhone/i.test(navigator.userAgent);
const method = isMobile ? "meshopt" : "draco"; // meshopt faster decode
```

## 8. Benchmark

```ts
const start = performance.now();
await loadModel(url);
console.log(`Load time: ${performance.now() - start}ms`);
```
