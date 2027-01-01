# جلسهٔ ۱۳۸ — Maps & Terrain

## اهداف

- Heightmap generation با noise.
- Terrain mesh creation.
- Map projections (Web Mercator).
- Path finding روی terrain.
- Terrain coloring.

## پیش‌نیاز

جلسهٔ ۱۳۷ (web-games)

## مدت

۱ ساعت

## تئوری

### Heightmap

یک 2D array از ارتفاع‌ها → 3D terrain:

```ts
const hm = generateHeightmap(128, 128, (x, y) => {
  return fractalNoise(x * 4, y * 4, 4); // mountains
});
```

### Noise Types

| Type | Use |
|---|---|
| `pseudoNoise` | Random but deterministic |
| `fractalNoise` | Natural terrain (multiple octaves) |
| `simplexNoise` | Better quality (library) |

### Terrain Mesh

```ts
// Heightmap → vertices + indices
const mesh = createTerrainMesh(hm, scale);
// → BufferGeometry با positions, indices, normals
```

### Web Mercator

```ts
// lat/lon → map coordinates
const { x, y } = latLonToMercator(35.6892, 139.6917); // Tokyo
```

### Terrain Coloring

```ts
// Height → color (green low, white high)
const color = terrainColor(height, maxHeight);
```

## کد مهم

```ts
// Generate terrain
const hm = generateHeightmap(128, 128, (x, y) => fractalNoise(x*4, y*4));
const mesh = createTerrainMesh(hm, 10);

// Path finding
const path = findPath(start, end, heightAt);
```

## اشتباهات رایج

- ❌ Uniform noise → unrealistic terrain.
- ❌ Too high resolution → performance.
- ❌ No LOD → distant terrain same detail.
- ❌ Flat shading → ugly.
- ❌ No texture → boring.

## Design Notes

- Noise = natural look.
- Resolution = balance detail/performance.
- LOD = essential for large terrain.
- Textures = grass, rock, snow.
- Lighting = crucial for depth.

## جمع‌بندی

- Heightmap = 2D heights → 3D terrain.
- Noise = fractal for natural.
- Mesh = vertices + indices + normals.
- Mercator = map projection.
- Path = A* on heightfield.

## جلسهٔ بعد

جلسهٔ ۱۳۹ — Generative & Audio-Reactive Art.

## لینک‌ها

- جلسهٔ ۱۳۷ — web-games
- جلسهٔ ۱۳۹ — generative-audio-art
- جلسهٔ ۱۳۸ — این جلسه
