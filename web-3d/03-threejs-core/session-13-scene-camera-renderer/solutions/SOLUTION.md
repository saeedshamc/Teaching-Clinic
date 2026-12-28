# راه‌حل تمرین‌های جلسهٔ ۱۳

## ۱. Camera switch

```ts
let camType: "perspective" | "orthographic" = "perspective";
window.addEventListener("keydown", (e) => {
  if (e.key === "c") {
    camType = camType === "perspective" ? "orthographic" : "perspective";
    // Recreate camera with same position
    camera = createCamera({ ...config, cameraType: camType });
  }
});
```

## ۲. Second cube

```ts
const cube2 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0xff6644, roughness: 0.8 })
);
cube2.position.set(3, 0.5, 2);
cube2.castShadow = true;
scene.add(cube2);
```

## ۳. Camera orbit

```ts
const radius = 10;
function animate() {
  const t = clock.getElapsedTime();
  camera.position.x = Math.cos(t * 0.2) * radius;
  camera.position.z = Math.sin(t * 0.2) * radius;
  camera.lookAt(0, 1, 0);
  renderer.render(scene, camera);
}
```

## ۴. Fog tuning

```ts
fog: { color: 0x0a0a1a, near: 8, far: 25 }
// Objects beyond 25 fully fogged, ground still visible at edges
```

## ۵. Shadow tuning

```ts
key.shadow.camera.left = -10;
key.shadow.camera.right = 10;
key.shadow.camera.top = 10;
key.shadow.camera.bottom = -10;
key.shadow.camera.near = 0.5;
key.shadow.camera.far = 30;
key.shadow.bias = -0.0005; // reduce acne
key.shadow.normalBias = 0.02;
```

## ۶. Responsive FOV

```ts
function updateFOV() {
  const aspect = window.innerWidth / window.innerHeight;
  const baseFOV = 60;
  // Wider screens → narrower FOV to keep object size consistent
  camera.fov = aspect < 1 ? baseFOV * 1.3 : baseFOV;
  camera.updateProjectionMatrix();
}
```

## ۷. Scene inspector

```ts
function inspectScene() {
  const el = document.getElementById("inspector");
  if (!el) return;
  el.innerHTML = scene.children.map(c =>
    `<div>${c.type} @ (${c.position.x.toFixed(1)}, ${c.position.y.toFixed(1)}, ${c.position.z.toFixed(1)})</div>`
  ).join("");
}
setInterval(inspectScene, 500);
```
