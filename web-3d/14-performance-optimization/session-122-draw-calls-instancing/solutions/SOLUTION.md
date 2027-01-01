# راه‌حل تمرین‌های جلسهٔ ۱۲۲

## ۱. Draw call count

```ts
const calls = [
  { objectId: 'a', geometry: 'box', material: 'wood', triangles: 100 },
  { objectId: 'b', geometry: 'sphere', material: 'metal', triangles: 200 },
];
analyzeDrawCalls(calls).totalDrawCalls === 2;
```

## ۲. Instancing detection

```ts
const trees = Array.from({length: 5}, (_, i) => ({
  objectId: `tree${i}`, geometry: 'tree', material: 'bark', triangles: 1000
}));
findInstancingOpportunities(trees)[0].count === 5;
```

## ۳. Batching recommendation

```ts
const results = recommendBatching(calls);
// results[0].strategy might be 'instancing' or 'merge-geometry'
```

## ۴. Budget check

```ts
const manyCalls = Array.from({length: 150}, (_, i) => ({
  objectId: `obj${i}`, geometry: `geo${i}`, material: `mat${i}`, triangles: 100
}));
checkDrawCallBudget(manyCalls, 100).passed === false;
```

## ۵. Auto-instancer

```ts
function autoInstance(scene: THREE.Scene) {
  const groups = groupByGeometryAndMaterial(scene.children);
  for (const group of groups) {
    if (group.length >= 3) {
      const instanced = new THREE.InstancedMesh(group[0].geometry, group[0].material, group.length);
      group.forEach((mesh, i) => instanced.setMatrixAt(i, mesh.matrix));
      scene.add(instanced);
      group.forEach(m => scene.remove(m));
    }
  }
}
```

## ۶. Merge strategy

```ts
function mergeStatic(scene: THREE.Scene) {
  const staticMeshes = scene.children.filter(m => m.userData.static);
  const merged = mergeGeometries(staticMeshes.map(m => m.geometry));
  const mesh = new THREE.Mesh(merged, staticMeshes[0].material);
  scene.add(mesh);
  staticMeshes.forEach(m => scene.remove(m));
}
```

## ۷. Performance profiler

```ts
class DrawCallProfiler {
  private history: number[] = [];
  record(count: number) { this.history.push(count); }
  average() { return this.history.reduce((a,b) => a+b) / this.history.length; }
  trend() { /* compare recent vs old */ }
}
```

## ۸. Dynamic batching

```ts
function dynamicBatch(scene: THREE.Scene, camera: Camera) {
  scene.children.forEach(obj => {
    const dist = camera.position.distanceTo(obj.position);
    if (dist > 50) obj.visible = false; // or merge into batch
  });
}
```
