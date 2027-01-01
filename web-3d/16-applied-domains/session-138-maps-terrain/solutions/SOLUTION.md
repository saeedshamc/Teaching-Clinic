# راه‌حل تمرین‌های جلسهٔ ۱۳۸

## ۱. Heightmap

```ts
generateHeightmap(5, 5, () => 0.5).data // → [0.5, 0.5, ...] (25 items)
```

## ۲. Noise

```ts
pseudoNoise(0.5, 0.5) === pseudoNoise(0.5, 0.5); // deterministic
// ولی pseudoNoise(0.5, 0.5) !== pseudoNoise(0.6, 0.5)
```

## ۳. Terrain mesh

```ts
const hm = generateHeightmap(4, 4, () => 0.5);
const mesh = createTerrainMesh(hm);
mesh.vertices.length === 16 * 3; // 16 verts * xyz
```

## ۴. Mercator projection

```ts
latLonToMercator(0, 0) // → { x: 0.5, y: 0.5 } (center of map)
```

## ۵. Fractal terrain

```ts
const hm = generateHeightmap(64, 64, (x, y) => fractalNoise(x*4, y*4, 4));
// Natural looking mountains/valleys
```

## ۶. Terrain coloring

```ts
terrainColor(0.1) // green (low)
terrainColor(0.5) // brown (mid)
terrainColor(0.9) // white (snow)
```

## ۷. Mountain generation

```ts
function mountainNoise(x: number, y: number): number {
  const n = fractalNoise(x * 3, y * 3, 4);
  return 1 - Math.abs(n * 2 - 1); // ridged
}
```

## ۸. River carving

```ts
function carveRiver(hm: HeightmapData, riverPath: {x:number,z:number}[]): HeightmapData {
  // برای هر vertex، فاصله تا river را حساب کن
  // اگر نزدیک → height را کم کن
  return modifiedHm;
}
```
