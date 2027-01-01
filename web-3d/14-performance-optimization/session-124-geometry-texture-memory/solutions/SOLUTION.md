# راه‌حل تمرین‌های جلسهٔ ۱۲۴

## ۱. Geometry size

```ts
geometryBytes({ vertexCount: 24, indexCount: 36, attributes: [
  { name: 'position', itemSize: 3 },
  { name: 'normal', itemSize: 3 },
  { name: 'uv', itemSize: 2 },
]}) === 24 * 8 * 4 + 36 * 2 = 835 bytes
```

## ۲. Texture size

```ts
textureBytes({ width: 512, height: 512, format: 'rgba8', mipmaps: false })
=== 512 * 512 * 4 = 1,048,576 bytes = 1 MB
```

## ۳. PBR memory

```ts
const tex = { width: 1024, height: 1024, format: 'rgba8', mipmaps: true };
pbrTextureMemory(tex, tex, tex) ≈ 3 * 5.59 MB ≈ 16.8 MB
```

## ۴. Budget check

```ts
const mem = { geometry: 100e6, textures: 300e6, total: 400e6 };
const budget = { geometry: 10e6, textures: 50e6, total: 64e6 };
checkMemoryBudget(mem, budget).passed === false;
```

## ۵. Compression savings

```ts
// 2048² RGBA8 = 16MB
// 2048² ASTC 8×8 = 4MB → 75% savings
const before = textureBytes({ width: 2048, height: 2048, format: 'rgba8' });
const after = textureBytes({ width: 2048, height: 2048, format: 'astc' });
// after ≈ before / 4
```

## ۶. Mipmap cost

```ts
// 4K = 4096×4096
// بدون mipmap: 4096² × 4 = 64MB
// با mipmap: 64MB × 4/3 ≈ 85MB → +33%
```

## ۷. Memory profiler

```ts
class MemoryProfiler {
  private history: { geometries: number; textures: number }[] = [];
  record(info: { memory: { geometries: number; textures: number } }) {
    this.history.push(info.memory);
  }
  detectLeak(): boolean {
    const recent = this.history.slice(-10);
    return recent.every((h, i) => i === 0 || h.geometries > recent[i-1].geometries);
  }
}
```

## ۸. Atlas packing

```ts
function packAtlas(textures: TextureInfo[], atlasSize = 2048): {x: number, y: number, w: number, h: number}[] {
  // Shelf packing: sort by height, place in rows
  const sorted = [...textures].sort((a, b) => b.height - a.height);
  let x = 0, y = 0, rowH = 0;
  return sorted.map(t => {
    if (x + t.width > atlasSize) { x = 0; y += rowH; rowH = 0; }
    const pos = { x, y, w: t.width, h: t.height };
    x += t.width; rowH = Math.max(rowH, t.height);
    return pos;
  });
}
```
