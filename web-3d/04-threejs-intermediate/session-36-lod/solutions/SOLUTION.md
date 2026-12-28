# راه‌حل تمرین‌های جلسهٔ ۳۶

## ۱. LOD tree

```ts
const lod = new THREE.LOD();
lod.addLevel(new THREE.Mesh(highGeo, mat), 0);
lod.addLevel(new THREE.Mesh(medGeo, mat), 50);
lod.addLevel(new THREE.Mesh(lowGeo, mat), 100);
scene.add(lod);
```

## ۲. Billboard

```ts
const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
lod.addLevel(sprite, 150);
```

## ۳. Tuning

```ts
// Test different distances — find where pop is least visible
// Usually: 0, 30, 80, 150 for typical scene
```

## ۴. Multiple objects

```ts
for (let i = 0; i < 5; i++) {
  const lod = createTreeLOD();
  lod.position.set(random, 0, random);
  scene.add(lod);
}
```

## ۵. HLOD

```ts
const hlod = new HLOD();
hlod.addCluster(objects, center, radius);
scene.add(hlod.getObject());
```

## ۶. Animation

```ts
lod.levels.forEach(level => {
  level.object.rotation.y += 0.01;
});
```

## ۷. Continuous LOD

```ts
// Use geometry morphing or shader-based detail reduction
// Complex — usually needs custom implementation
```

## ۸. Streaming

```ts
camera.addEventListener('change', () => {
  updateLODLevels(camera.position);
});
```
