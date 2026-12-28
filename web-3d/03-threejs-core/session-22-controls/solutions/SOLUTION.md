# راه‌حل تمرین‌های جلسهٔ ۲۲

## ۱. Zoom limits

```ts
controls.minDistance = 3;
controls.maxDistance = 20;
```

## ۲. Pan limits

```ts
controls.addEventListener("change", () => {
  controls.target.x = THREE.MathUtils.clamp(controls.target.x, -10, 10);
  controls.target.z = THREE.MathUtils.clamp(controls.target.z, -10, 10);
});
```

## ۳. Bookmarks

```ts
const bookmarks = [
  { pos: [5,3,5], look: [0,0,0] },
  { pos: [0,10,0], look: [0,0,0] },
  // ...
];
window.addEventListener("keydown", e => {
  if (e.key >= "1" && e.key <= "5") {
    const b = bookmarks[parseInt(e.key) - 1];
    transitionToPosition(camera, controls,
      new THREE.Vector3(...b.pos), new THREE.Vector3(...b.look));
  }
});
```

## ۴. Touch support

OrbitControls به‌صورت built-in از touch پشتیبانی می‌کند — یک finger rotate، دو finger pinch zoom + pan.

## ۵. Smooth follow

```ts
function animate() {
  controls.target.lerp(player.position, 0.1);
  controls.update();
}
```

## ۶. First-person controls

```ts
// yaw/pitch from mouse, WASD velocity
const velocity = new THREE.Vector3();
window.addEventListener("mousemove", e => {
  yaw -= e.movementX * 0.002;
  pitch -= e.movementY * 0.002;
});
// Apply to camera quaternion
camera.quaternion.setFromEuler(new THREE.Euler(pitch, yaw, 0, "YXZ"));
```

## ۷. Cinematic path

```ts
const curve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 5, 10),
  new THREE.Vector3(5, 3, 5),
  new THREE.Vector3(0, 8, -5),
]);
let t = 0;
function animate() {
  t = (t + 0.001) % 1;
  const pos = curve.getPointAt(t);
  const look = curve.getPointAt((t + 0.01) % 1);
  camera.position.copy(pos);
  camera.lookAt(look);
}
```
