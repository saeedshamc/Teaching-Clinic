# راه‌حل تمرین‌ها — جلسهٔ ۲

## آسان

### ۱. رنگ قرمز + roughness

```ts
const cubeMat = new THREE.MeshStandardMaterial({
  color: 0xff4444,
  roughness: 0.8,
  metalness: 0.0,
});
```

### ۲. Sphere دوم

```ts
const sphereGeo = new THREE.SphereGeometry(0.7, 32, 32);
const sphereMat = new THREE.MeshStandardMaterial({ color: 0x66ff99 });
const sphere = new THREE.Mesh(sphereGeo, sphereMat);
sphere.position.set(-2.5, 0.7, 1);
sphere.castShadow = true;
scene.add(sphere);
// در tick: sphere.rotation.y += dt;
```

### ۳. GridHelper

```ts
scene.add(new THREE.GridHelper(20, 20, 0x334455, 0x223344));
```

## متوسط

### ۴. Wireframe clone

```ts
const wireGeo = new THREE.BoxGeometry(1.55, 1.55, 1.55);
const wireMat = new THREE.MeshBasicMaterial({
  color: 0x6ea8fe, wireframe: true, transparent: true, opacity: 0.35,
});
const wire = new THREE.Mesh(wireGeo, wireMat);
wire.position.y = 0.7;
scene.add(wire);
// در tick: wire.rotation.copy(cube.rotation);
```

### ۵. FOV slider

```html
<input id="fov" type="range" min="20" max="90" value="45" />
```

```ts
document.getElementById("fov")!.addEventListener("input", (e) => {
  camera.fov = +(e.target as HTMLInputElement).value;
  camera.updateProjectionMatrix();
});
```

### ۶. Mouse-reactive rotation

```ts
let mx = 0, my = 0;
window.addEventListener("pointermove", (e) => {
  mx = (e.clientX / innerWidth) * 2 - 1;
  my = (e.clientY / innerHeight) * 2 - 1;
});
// در tick:
cube.rotation.y += dt * 0.8 + mx * dt * 2;
cube.rotation.x = my * 0.5;
```

## سخت

### ۷. Light helpers

```ts
import { DirectionalLightHelper } from "three/addons/helpers/DirectionalLightHelper.js";
const helper = new DirectionalLightHelper(key, 1);
helper.material.color.set(0xffff00); // یا رنگ دلخواه
scene.add(helper);
```

### ۸. Split-screen

```ts
const camera2 = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 100);
camera2.position.set(0, 10, 0);
camera2.lookAt(0, 0, 0);

// در tick:
renderer.setScissorTest(true);
renderer.setViewport(0, 0, innerWidth / 2, innerHeight);
renderer.setScissor(0, 0, innerWidth / 2, innerHeight);
renderer.render(scene, camera);
renderer.setViewport(innerWidth / 2, 0, innerWidth / 2, innerHeight);
renderer.setScissor(innerWidth / 2, 0, innerWidth / 2, innerHeight);
renderer.render(scene, camera2);
```

### ۹. LoadingManager

```ts
const manager = new THREE.LoadingManager();
manager.onStart = () => document.body.classList.add("loading");
manager.onLoad = () => document.body.classList.remove("loading");
const loader = new THREE.TextureLoader(manager);
```
