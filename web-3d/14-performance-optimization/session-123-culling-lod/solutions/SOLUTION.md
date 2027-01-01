# راه‌حل تمرین‌های جلسهٔ ۱۲۳

## ۱. Sphere visibility

```ts
sphereVisible({ x: 0, y: 0, z: 0, r: 1 }, [{ nx: 1, ny: 0, nz: 0, d: 0 }]) === true;
```

## ۲. LOD selection

```ts
const levels = [{ maxDistance: 10 }, { maxDistance: 50 }, { maxDistance: Infinity }];
pickLod(5, levels) === 0;
pickLod(30, levels) === 1;
pickLod(100, levels) === 2;
```

## ۳. Frustum planes

```ts
const identity = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
const planes = frustumPlanesFromViewProj(identity);
// planes.length === 6
```

## ۴. Occlusion detection

```ts
const cam = { x: 0, y: 0, z: 0 };
const wall = [{ x: 0, y: 0, z: 50, radius: 30 }];
const obj = { x: 0, y: 0, z: 100, r: 2 };
isOccluded(cam, obj, wall) === true;
```

## ۵. Hysteresis tuning

```ts
const lod = new LodHysteresis(levels, 0.5); // 50% margin — very sticky
// با hysteresis بالا، object دیرتر سطح عوض می‌کند
```

## ۶. Screen-space LOD

```ts
screenSizePixels(1, 10, 60, 800);
// = 1 / (2 * 10 * tan(30°)) * 800 ≈ 69 pixels
```

## ۷. GPU occlusion query

```ts
class OcclusionQueryPool {
  private queries: WebGLQuery[] = [];
  begin() { /* gl.beginQuery(GL_ANY_SAMPLES_PASSED, query) */ }
  end() { /* gl.endQuery */ }
  async read(): Promise<boolean> { /* poll gl.getQueryParameter */ }
}
```

## ۸. Hierarchical culling

```ts
class Octree {
  children: Octree[] = [];
  objects: Mesh[] = [];
  // divide space, insert objects, cull whole subtree if outside frustum
}
```
