# جلسهٔ ۶۱ — Texture Painting و Detail

## اهداف

- PBR texture maps (base color, normal, roughness, metallic, AO).
- Texture resolution guidelines.
- Detail techniques (normal maps, parallax, decals).
- Texture compression for web.

## پیش‌نیاز

جلسهٔ ۵۱ (uv-unwrapping), جلسهٔ ۵۲ (pbr-materials), جلسهٔ ۵۳ (baking)

## مدت

۱٫۵ ساعت

## ⚠️ Verification Status

Blender نصب نیست — techniques و code ارائه شده، manual verification لازم.

## تئوری

### PBR Texture Maps

| Map | Channel | sRGB | Purpose |
|---|---|---|---|
| Base Color | RGB | ✅ | Diffuse color |
| Normal | RGB | ❌ | Surface detail |
| Roughness | G | ❌ | Surface roughness |
| Metallic | B | ❌ | Metal vs dielectric |
| AO | R | ❌ | Contact shadows |
| Height | G | ❌ | Parallax/displacement |

### Texture Resolution

```ts
// Heuristic based on distance
function getTextureRes(objectSize, cameraDistance) {
  const ratio = cameraDistance / objectSize;
  if (ratio < 2) return 4096;   // Close-up
  if (ratio < 5) return 2048;   // Medium
  if (ratio < 10) return 1024;  // Far
  return 512;                    // Very far
}
```

### Detail Techniques

| Technique | Cost | Quality | Use Case |
|---|---|---|---|
| Geometry | High | Best | Hero objects |
| Normal Map | Low | Good | Most surfaces |
| Parallax | Medium | Good | Ground, walls |
| Tessellation | High | Best | Close-up |
| Decals | Low | Good | Damage, text |

### Texture Compression

- **PNG**: Lossless, large, good compatibility
- **WebP**: Lossy, medium, excellent web support
- **KTX2/Basis**: GPU compressed, small, best for web

## کد مهم

```ts
// Check texture maps
const result = checkTextureMaps({
  hasBaseColor: true,
  hasNormal: true,
  hasRoughness: true,
  hasMetallic: true,
  hasAO: true,
});

// Get resolution
const res = getTextureResolution(1, 3); // 2048
```

## اشتباهات رایج

- ❌ Wrong color space → washed out colors.
- ❌ Too high resolution → memory issues.
- ❌ Missing normal map → flat surfaces.
- ❌ No AO → no contact shadows.

## Design Notes

- Base color = sRGB, others = linear.
- Normal maps = fake detail cheaply.
- Resolution = balance quality vs performance.
- KTX2 = best compression for web.
- AO = adds realism cheaply.

## جمع‌بندی

- PBR needs multiple maps.
- Resolution depends on camera distance.
- Normal maps = cheap detail.
- Compress textures for web.

## جلسهٔ بعد

جلسهٔ ۶۲ — Blender Web Pipeline (آخر فاز ۵).

## لینک‌ها

- جلسهٔ ۵۱ — uv-unwrapping
- جلسهٔ ۵۲ — pbr-materials-blender
- جلسهٔ ۵۳ — lighting-baking
- جلسهٔ ۴۴ — ktx2-basis-textures
