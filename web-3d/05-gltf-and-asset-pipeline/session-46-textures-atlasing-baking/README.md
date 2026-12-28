# جلسهٔ ۴۶ — Textures، Atlasing و Baking

## اهداف

- Texture sizing برای web.
- Texture atlasing — چند texture در یک file.
- Baking — lightmaps، AO، normal maps.
- UV requirements برای baking.

## پیش‌نیاز

جلسهٔ ۲۰ (textures), جلسهٔ ۴۴ (ktx2)

## مدت

۱٫۵ ساعت

## تئوری

### Texture Sizing

| Display Size | DPR | Texture Size |
|---|---|---|
| 500px | 2 | 1024 |
| 1000px | 2 | 2048 |
| 2000px | 2 | 4096 |

Power-of-two برای mipmaps.

### Texture Atlasing

چند texture در یک atlas — fewer draw calls، better caching:

```
┌─────────────┐
│  tex1  │tex2│
│─────────┼────│
│  tex3  │tex4│
└─────────────┘
```

UVs باید atlas coordinates را reflect کنند.

### Baking Types

| Type | What | Use Case |
|---|---|---|
| Lightmap | Static lighting | Architecture, interiors |
| AO | Contact shadows | Adding depth cheaply |
| Normal map | High-poly detail | Detailed surfaces |
| Curvature | Edge wear | Material variation |

### Lightmap UV Requirements

- No overlapping UVs — critical.
- Padding بین islands — prevent bleeding.
- Resolution 2048+ برای quality.

## کد مهم

```ts
// Pack textures
const result = packTextures(textures, { maxSize: 2048, padding: 4 });
// → atlasWidth, atlasHeight, layout[]

// Optimal size
const size = optimalTextureSize(500, 300, 2);
// → { width: 1024, height: 1024 }

// Memory estimate
const mem = textureMemorySize(1024, 1024, "bc1");
// → ~0.5MB vs 4MB RGBA8
```

## اشتباهات رایج

- ❌ Atlas بدون padding → bleeding.
- ❌ Overlapping lightmap UVs → artifacts.
- ❌ Texture size غیر power-of-two → mipmap issues.
- ❌ Baking بدون proper UV unwrap → bad results.

## Design Notes

- Atlasing برای UI icons، small textures — fewer requests.
- Baking برای static scenes — huge performance win.
- AO bake حتی بدون lightmaps — adds realism cheaply.
- Texture budget مهم — VRAM محدود.

## جمع‌بندی

- Atlas برای combining، bake برای precomputed lighting.
- Power-of-two + padding essential.
- Lightmap UVs must not overlap.

## جلسهٔ بعد

جلسهٔ ۴۷ — Naming conventions، budgets و licensing.

## لینک‌ها

- جلسهٔ ۴۴ — ktx2-textures
- جلسهٔ ۴۷ — naming/budgets
- جلسهٔ ۱۴ — performance optimization
