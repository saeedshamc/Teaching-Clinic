# جلسهٔ ۴۳ — Draco و Meshopt Compression

## اهداف

- Draco geometry compression را بفهمید.
- Meshopt decoder و encoder.
- Quantization برای precision reduction.
- Compression pipeline و trade-offs.

## پیش‌نیاز

جلسهٔ ۴۱ (gltf-structure), جلسهٔ ۴۲ (loading)

## مدت

۱٫۵ ساعت

## تئوری

### Draco

- Geometry compression — positions، normals، UVs، indices.
- ~90% size reduction.
- نیاز به WASM decoder در browser.
- Encode time طولانی — offline.

```ts
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
loader.setDRACOLoader(dracoLoader);
```

### Meshopt

- Geometry + texture compression.
- ~85% reduction — کمی کمتر از Draco.
- Decode سریع‌تر — real-time friendly.
- پشتیبانی مدرن — WebAssembly decoder.

```ts
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
loader.setMeshoptDecoder(MeshoptDecoder);
```

### Quantization

- Float → int با fixed precision.
- بدون decoder — GPU native.
- ~70% reduction.
- Lossy — precision trade-off.

### Compression Pipeline

```
Model → Simplify → Quantize → Compress (Draco/Meshopt) → Texture Compress (KTX2) → Optimize
```

## کد مهم

```ts
// gltfpack command
// gltfpack -i input.glb -o output.glb -cc -tc -kn
// -cc = Draco compression
// -tc = KTX2 texture compression
// -kn = keep named nodes
```

## اشتباهات رایج

- ❌ Draco بدون decoder path → load fail.
- ❌ Compression level خیلی بالا → long encode time.
- ❌ Quantization bits خیلی کم → visible artifacts.
- ❌ Texture compression بدون KTX2Loader → wrong colors.

## Design Notes

- Draco برای max compression — offline processing.
- Meshopt برای real-time — faster decode.
- Quantize برای simple cases — no decoder overhead.
- همیشه compression را با visual quality check کنید.

## جمع‌بندی

- Draco = max compression, slow decode.
- Meshopt = good compression, fast decode.
- Quantization = simple, no decoder.

## جلسهٔ بعد

جلسهٔ ۴۴ — KTX2/Basis texture compression.

## لینک‌ها

- جلسهٔ ۴۴ — KTX2 textures
- جلسهٔ ۴۲ — loading models
- جلسهٔ ۴۶ — texture atlasing/baking
