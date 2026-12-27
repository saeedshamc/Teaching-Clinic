# راه‌حل تمرین‌ها — جلسهٔ ۷

## آسان

### ۱. byGeometry

```ts
const byGeometry: Record<string, number> = {};
for (const m of meshes) {
  byGeometry[m.geometry] = (byGeometry[m.geometry] ?? 0) + m.count;
}
// add to report
```

### ۲. isBottleneck

```ts
function isBottleneck(report: DrawCallReport): "drawcalls" | "triangles" | "vertices" | "balanced" {
  if (report.totalDrawCalls > 500) return "drawcalls";
  if (report.totalTriangles > 2_000_000) return "triangles";
  if (report.totalVertices > 2_000_000) return "vertices";
  return "balanced";
}
```

### ۳. texture memory

```ts
const TEXTURE_SIZES = { "1k": 4, "2k": 16, "4k": 64 }; // MB uncompressed
function textureMemory(size: "1k" | "2k" | "4k", hasMipmaps = true): number {
  const base = TEXTURE_SIZES[size];
  return hasMipmaps ? base * 1.33 : base;
}
```

## متوسط

### ۴. SceneOptimizer

```ts
class SceneOptimizer {
  optimize(meshes: MeshDesc[]): { suggestions: string[]; priority: number }[] {
    const report = analyzeScene(meshes);
    return report.suggestions.map(s => ({
      suggestions: [s],
      priority: s.includes("draw calls") ? 10 : s.includes("merge") ? 8 : 5,
    })).sort((a, b) => b.priority - a.priority);
  }
}
```

### ۵. Dynamic objects

```ts
// در MeshDesc اضافه کن:
interface MeshDesc {
  // ...existing
  dynamic?: boolean; // object moves/rotates
}

// در suggestOptimization:
if (mesh.dynamic) return "Keep separate — dynamic objects can't be merged";
```

### 6. DrawCallBudget

```ts
class DrawCallBudget {
  constructor(private limit: number) {}
  check(calls: number): { ok: boolean; percent: number } {
    return { ok: calls <= this.limit, percent: Math.round(calls / this.limit * 100) };
  }
}
```

## سخت

### ۷. Batcher

```ts
class Batcher {
  batch(meshes: MeshDesc[]): Map<string, MeshDesc[]> {
    const groups = new Map<string, MeshDesc[]>();
    for (const m of meshes) {
      const key = `${m.geometry}|${m.material}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(m);
    }
    return groups;
  }
}
```

### ۸. GPU-specific memory

```ts
// VBO: position(3) + normal(3) + uv(2) + tangent(4) = 12 floats * 4 bytes = 48 bytes/vertex
// IBO: 3 indices * 4 bytes = 12 bytes/triangle
const VERTEX_STRIDE = 48;
const INDEX_STRIDE = 12;
// geometryMB = (vertices * VERTEX_STRIDE + triangles * INDEX_STRIDE) / 1048576
```

### ۹. PerformancePredictor

```ts
class PerformancePredictor {
  predict(tier: PerfTier, drawCalls: number, triangles: number): number {
    const base = { high: 60, medium: 30, low: 15, fallback: 5 }[tier];
    const callPenalty = drawCalls / 100;
    const triPenalty = triangles / 1_000_000;
    return Math.max(1, base - callPenalty - triPenalty);
  }
}
```
