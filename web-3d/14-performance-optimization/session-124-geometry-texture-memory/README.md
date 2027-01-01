# جلسهٔ ۱۲۴ — Geometry & Texture Memory

## اهداف

- محاسبهٔ دقیق GPU memory برای geometry و texture.
- بودجهٔ حافظه و تشخیص over-budget.
- Texture compression (KTX2, Basis, ASTC, ETC).
- Mipmap overhead.

## پیش‌نیاز

جلسهٔ ۱۲۳ (culling-lod)

## مدت

۱ ساعت

## تئوری

### Geometry Memory

هر vertex = `attribute_count × 4 bytes` (float32). Box معمولی: ۲۴ vertex × ۸ float (pos+normal+uv) × ۴ = ۷۶۸ بایت + indices.

### Texture Memory

`width × height × bytes_per_pixel × mipmap_factor`

| Format | Bytes/pixel | 1024² texture |
|---|---|---|
| RGBA8 | 4 | 4 MB |
| RGB8 | 3 | 3 MB |
| RGBA32F | 16 | 16 MB |
| ASTC 8×8 | ~1 | ~1 MB |
| ETC1 | ~0.5 | ~0.5 MB |

**Mipmaps**: +۳۳٪ (هر سطح نصف resolution).

### بودجهٔ حافظه

| Device | Geometry | Textures | Total |
|---|---|---|---|
| Mobile low-end | 10 MB | 50 MB | 64 MB |
| Mobile high-end | 50 MB | 200 MB | 256 MB |
| Desktop | 200 MB | 500 MB | 1 GB |

### Texture Compression

- **KTX2/Basis**: GPU-native compressed — باید از ابتدا compressed باشد.
- **ASTC**: mobile (iOS/Android جدید).
- **ETC1/ETC2**: Android قدیمی.
- **BC/DXT**: desktop.

## کد مهم

```ts
const mem = totalMemory(geometries, textures);
const budget = { geometry: 50e6, textures: 200e6, total: 256e6 };
const check = checkMemoryBudget(mem, budget);
if (!check.passed) console.log('Over budget:', check.over);

// Find biggest offenders
const top = largestTextures(textures, 5);
const heaviest = highestPoly(geometries);
```

## اشتباهات رایج

- ❌ 4K texture بدون compression → 67MB برای یک texture!
- ❌ Mipmaps را فراموش کردن → +۳۳٪ memory و shimmering.
- ❌ Texture تکراری → یک texture را چند بار load.
- ❌ RGBA32F برای کارهای ساده → 4× memory.
- ❌ Geometry با attribute اضافه → هر attribute = ۴ bytes/vertex.

## Design Notes

- Budget اول، asset بعد.
- KTX2 = best compression.
- Mipmap = همیشه (مگر دلیلی خاص).
- Atlas = یک texture بزرگ به جای چندتا.
- Measure → `renderer.info.memory`.

## جمع‌بندی

- Geometry = vertices × attributes × 4 bytes.
- Texture = w × h × bpp × mipmap factor.
- Budget per device tier.
- Compress aggressively for mobile.
- Atlas and reuse.

## جلسهٔ بعد

جلسهٔ ۱۲۵ — Compression & Runtime.

## لینک‌ها

- جلسهٔ ۱۲۳ — culling-lod
- جلسهٔ ۱۲۵ — compression-runtime
- جلسهٔ ۱۲۴ — این جلسه
