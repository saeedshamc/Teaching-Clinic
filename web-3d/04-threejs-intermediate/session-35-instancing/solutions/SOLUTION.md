# راه‌حل تمرین‌های جلسهٔ ۳۵

## ۱. Forest

```ts
const treeGeo = new THREE.ConeGeometry(1, 3, 8);
const treeMat = new THREE.MeshStandardMaterial({ color: 0x228822 });
const trees = new THREE.InstancedMesh(treeGeo, treeMat, 1000);
const matrix = new THREE.Matrix4();
for (let i = 0; i < 1000; i++) {
  const x = (Math.random() - 0.5) * 100;
  const z = (Math.random() - 0.5) * 100;
  matrix.makeTranslation(x, 1.5, z);
  trees.setMatrixAt(i, matrix);
}
scene.add(trees);
```

## ۲. Colors

```ts
trees.setColorAt(i, new THREE.Color().setHSL(0.3, 0.7, 0.2 + Math.random() * 0.2));
```

## ۳. Animation

```ts
function animate() {
  const matrix = new THREE.Matrix4();
  const pos = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const euler = new THREE.Euler();

  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, matrix);
    matrix.decompose(pos, quat, scale);
    euler.setFromQuaternion(quat);
    euler.y += 0.01;
    quat.setFromEuler(euler);
    matrix.compose(pos, quat, scale);
    mesh.setMatrixAt(i, matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}
```

## ۴. Distribution

```ts
// Grid: regular spacing
// Random: natural variation
// Poisson disc: even distribution without overlap
```

## ۵. Wind

```glsl
// In vertex shader
uniform float time;
float wind = sin(position.x * 0.1 + time) * 0.1;
transformed.x += wind * position.y;
```

## ۶. LOD + instancing

```ts
const lod = new THREE.LOD();
lod.addLevel(highDetailInstanced, 0);
lod.addLevel(lowDetailInstanced, 50);
```

## ۷. Crowd

```ts
// 1000 instances with simple walk animation
// Each frame update matrices with position + bobbing
```

## ۸. Instanced particles

```ts
// Use InstancedMesh with small sphere/plane geometry
// Update positions each frame for particle motion
```
