# راه‌حل تمرین‌های جلسهٔ ۴۶

## ۱. Atlas packer

```ts
const textures = [
  { name: "icon1", width: 128, height: 128 },
  { name: "icon2", width: 256, height: 256 },
  // ...
];
const result = packTextures(textures, { maxSize: 1024, padding: 4, format: "png" });
// Draw layout on canvas for visualization
```

## ۲. Size calculator

```ts
const sizes = [
  optimalTextureSize(256, 256, 2),
  optimalTextureSize(512, 512, 2),
  optimalTextureSize(1024, 1024, 2),
];
```

## ۳. Memory

```ts
console.log("RGBA8:", textureMemorySize(1024,1024,"rgba8") / 1024 / 1024, "MB");
console.log("BC1:", textureMemorySize(1024,1024,"bc1") / 1024 / 1024, "MB");
console.log("KTX2:", estimateTextureSize(1024,1024,"ktx2-etc1s") / 1024 / 1024, "MB");
```

## ۴. UV remapping

```ts
const uv = atlasUV(layout, atlasW, atlasH, originalU, originalV);
geometry.attributes.uv.setXY(i, uv.u, uv.v);
```

## ۵. Lightmap UVs

```ts
// In Blender: Smart UV Project
// Check: no overlaps, padding ≥4px
// Export as second UV channel (UV2)
```

## ۶. AO baking

```bash
# Blender: Render Properties → Bake → Ambient Occlusion
# Or use tool like xNormal, Substance
```

## ۷. Dynamic atlas

```ts
// Re-pack when textures change
// Keep spare space for growth
```

## 8. Multi-atlas

```ts
// Split by material or distance
// Load atlas based on camera position
```
