# جلسهٔ ۴۴ — KTX2/Basis Texture Compression

## اهداف

- KTX2 format و Basis Universal را بفهمید.
- ETC1S vs UASTC modes.
- Texture sizing و mipmap generation.
- GPU texture compression benefits.

## پیش‌نیاز

جلسهٔ ۲۰ (textures), جلسهٔ ۴۳ (draco-meshopt)

## مدت

۱٫۵ ساعت

## تئوری

### KTX2 — چرا؟

| Format | Size | GPU Upload | Decode |
|---|---|---|---|
| PNG | Large | Decode to RGBA | CPU decode |
| JPEG | Medium | Decode to RGB | CPU decode |
| WebP | Small | Decode to RGBA | CPU decode |
| **KTX2** | **Smallest** | **Direct GPU upload** | **No decode** |

KTX2 = compressed texture format — GPU directly uses compressed data.

### Basis Universal Modes

| Mode | Quality | Size | Use For |
|---|---|---|---|
| ETC1S | Good | Smallest | baseColor، emissive، opacity |
| UASTC | Best | Larger | normal، metallicRoughness، ORM، HDR |

### KTX2Loader Setup

```ts
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
const ktx2Loader = new KTX2Loader();
ktx2Loader.setTranscoderPath("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/basis/");
ktx2Loader.detectSupport(renderer);
```

### Texture Sizing

- Power-of-two required for mipmaps.
- Match display size × DPR.
- 4K max برای most cases.

## کد مهم

```ts
// Check KTX2 file
if (isKTX2(buffer)) {
  // It's a KTX2 file
}

// Recommend format
const rec = recommendTextureFormat({ type: "baseColor" });
// → ktx2-etc1s
```

## اشتباهات رایج

- ❌ KTX2 بدون transcoder path → load fail.
- ❌ ETC1S برای normal maps → quality loss.
- ❌ Texture size غیر power-of-two → mipmap issues.
- ❌ فراموش detectSupport → wrong transcoder.

## Design Notes

- KTX2 برای production — smaller + faster.
- ETC1S برای color، UASTC برای data maps.
- Mipmaps برای performance — auto-generate.
- HDR textures نیاز UASTC.

## جمع‌بندی

- KTX2 = GPU-native compression — fastest upload.
- ETC1S for color، UASTC for quality.
- Power-of-two + mipmaps essential.

## جلسهٔ بعد

جلسهٔ ۴۵ — gltf-transform و gltfpack.

## لینک‌ها

- جلسهٔ ۴۳ — draco-meshopt
- جلسهٔ ۴۵ — gltf-transform
- جلسهٔ ۲۰ — textures
