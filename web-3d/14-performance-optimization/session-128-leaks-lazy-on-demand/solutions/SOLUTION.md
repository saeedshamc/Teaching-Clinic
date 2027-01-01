# راه‌حل تمرین‌های جلسهٔ ۱۲۸

## ۱. Leak detection

```ts
const d = new LeakDetector();
d.alloc('geometry', 'g1');
d.alloc('geometry', 'g2');
d.free('geometry', 'g1');
d.hasLeaks() === true;
d.leaks()[0].count === 1;
```

## ۲. Lazy loader

```ts
const loader = new LazyLoader(async (key) => `loaded-${key}`);
await loader.get('test') === 'loaded-test';
```

## ۳. Cache hit

```ts
let count = 0;
const loader = new LazyLoader(async (key) => { count++; return key; });
await loader.get('a');
await loader.get('a');
count === 1; // cached
```

## ۴. Concurrent dedup

```ts
await Promise.all([loader.get('a'), loader.get('a'), loader.get('a')]);
count === 1; // deduplicated
```

## ۵. On-demand render

```ts
const od = new OnDemandRenderer(callback);
od.invalidate();
od.invalidate();
od.invalidate();
// فقط یک render در frame بعد
```

## ۶. Intersection loading

```ts
const loader = new LazySceneLoader(async (id) => { loaded.push(id); });
await loader.checkVisibility([
  { id: 'visible', isIntersecting: true, intersectionRatio: 1 },
  { id: 'hidden', isIntersecting: false, intersectionRatio: 0 },
]);
loaded === ['visible'];
```

## ۷. Full disposal pattern

```ts
function disposeMesh(mesh: THREE.Mesh) {
  mesh.geometry.dispose();
  const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  mats.forEach(m => {
    Object.values(m).forEach(v => {
      if (v && typeof v === 'object' && 'dispose' in v) v.dispose();
    });
    m.dispose();
  });
}
```

## ۸. Memory monitor

```ts
class MemoryMonitor {
  private history: number[] = [];
  record(info: { memory: { geometries: number; textures: number } }) {
    this.history.push(info.memory.geometries + info.memory.textures);
  }
  isLeaking(): boolean {
    if (this.history.length < 10) return false;
    const recent = this.history.slice(-5);
    const older = this.history.slice(-10, -5);
    const recentAvg = recent.reduce((a,b)=>a+b)/recent.length;
    const olderAvg = older.reduce((a,b)=>a+b)/older.length;
    return recentAvg > olderAvg * 1.1; // 10% growth
  }
}
```
