# جلسهٔ ۱۲۲ — Draw Calls & Instancing

## اهداف

- Draw call analysis و bottleneck detection.
- Instancing opportunities.
- Batching strategies (merge, instancing, texture atlas).
- Performance estimation.

## پیش‌نیاز

جلسهٔ ۱۲۱ (performance-budget)

## مدت

۱ ساعت

## تئوری

### Draw Call چیست؟

هر object که render می‌شود = یک draw call. CPU باید به GPU بگوید «این geometry را با این material بکش».

**هزینه**: ~0.01ms per draw call (CPU overhead).

### Instancing

وقتی چند object **geometry و material یکسان** دارند:

```ts
// Bad: 100 draw calls
for (let i = 0; i < 100; i++) {
  scene.add(new Mesh(treeGeometry, treeMaterial));
}

// Good: 1 draw call
const instanced = new InstancedMesh(treeGeometry, treeMaterial, 100);
for (let i = 0; i < 100; i++) {
  instanced.setMatrixAt(i, matrix);
}
```

**Savings**: N-1 draw calls per instanced group.

### Batching Strategies

| Strategy | When | Savings |
|---|---|---|
| **Instancing** | Same geometry+material, N objects | N-1 draw calls |
| **Merge geometry** | Static objects, same material | N-1 draw calls |
| **Texture atlas** | Many materials | Fewer state changes |
| **LOD** | Distant objects | Fewer triangles |

### Bottleneck Detection

```
cpuTime = drawCalls * 0.01ms
gpuTime = drawCalls * avgTriangles * 0.0001ms
bottleneck = cpuTime > gpuTime ? 'cpu' : 'gpu'
```

- **CPU bound**: زیاد draw call، کم triangle → instancing/merging.
- **GPU bound**: کم draw call، زیاد triangle → LOD/simplification.

## کد مهم

```ts
// Analyze scene
const calls = getDrawCalls(scene);
const stats = analyzeDrawCalls(calls);
console.log(`Draw calls: ${stats.totalDrawCalls}, Triangles: ${stats.totalTriangles}`);

// Find instancing opportunities
const opportunities = findInstancingOpportunities(calls);
// → [{ geometry: 'tree', material: 'bark', count: 100, savings: 99 }]

// Check budget
const budget = checkDrawCallBudget(calls, 100);
if (!budget.passed) {
  console.log(budget.suggestions);
}
```

## اشتباهات رایج

- ❌ Create mesh per object → instancing missed.
- ❌ Too many materials → texture atlas needed.
- ❌ Static objects not merged → wasteful draw calls.
- ❌ No LOD → GPU bound on distant objects.
- ❌ Not measuring → can't optimize.

## Design Notes

- Draw calls = CPU bottleneck.
- Triangles = GPU bottleneck.
- Instancing = best for repeated objects.
- Merging = best for static scenes.
- Atlas = best for many materials.

## جمع‌بندی

- Draw calls = per-object CPU cost.
- Instancing = N objects → 1 draw call.
- Batching = merge/atlas/LOD.
- Bottleneck = cpu vs gpu.
- Budget = 100 draw calls typical.

## جلسهٔ بعد

جلسهٔ ۱۲۳ — Culling & LOD.

## لینک‌ها

- جلسهٔ ۱۲۱ — performance-budget
- جلسهٔ ۱۲۳ — culling-lod
- جلسهٔ ۱۲۲ — این جلسه
