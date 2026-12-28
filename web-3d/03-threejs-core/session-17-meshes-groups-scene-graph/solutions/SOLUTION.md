# راه‌حل تمرین‌های جلسهٔ ۱۷

## ۱. Robot wave

```ts
armL.rotation.z = Math.sin(t * 2) * 0.8;
armR.rotation.z = -Math.sin(t * 2) * 0.8;
```

## ۲. Hat

```ts
const hat = new THREE.Mesh(
  new THREE.ConeGeometry(0.3, 0.3, 8),
  new THREE.MeshStandardMaterial({ color: 0xff0000 })
);
hat.position.y = 0.5;
head.add(hat); // child of head → moves with it
```

## ۳. Car hierarchy

```ts
const car = new THREE.Group();
const body = new THREE.Mesh(carBodyGeo, carBodyMat);
car.add(body);
for (const [x, z] of [[-1,-1],[1,-1],[-1,1],[1,1]]) {
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(x*1.2, 0.4, z*1.5);
  const wheel = new THREE.Mesh(wheelGeo, wheelMat);
  wheelPivot.add(wheel);
  car.add(wheelPivot);
}
```

## ۴. Stats

```ts
function stats(root) {
  let meshes=0, groups=0, lights=0;
  root.traverse(c => {
    if (c.isMesh) meshes++;
    if (c.isGroup) groups++;
    if (c.isLight) lights++;
  });
  console.log({meshes, groups, lights});
}
setInterval(()=>stats(scene), 1000);
```

## ۵. Transform gizmo

```ts
const selected = new THREE.AxesHelper(1);
scene.add(selected);
function select(obj) {
  selected.position.copy(obj.getWorldPosition(new THREE.Vector3()));
}
```

## ۶. Deep clone

```ts
const clone = robot.clone(true); // true = recursive
clone.position.x = 5; // original unaffected
```

## ۷. Simplified IK

```ts
// Law of cosines for 2-bone IK
function solveIK(upperLen, lowerLen, targetDist) {
  const cos = (upperLen**2 + lowerLen**2 - targetDist**2) / (2*upperLen*lowerLen);
  return Math.acos(Math.min(1, Math.max(-1, cos)));
}
```
