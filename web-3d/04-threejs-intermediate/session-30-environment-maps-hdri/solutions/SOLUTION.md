# راه‌حل تمرین‌های جلسهٔ ۳۰

## ۱. Intensity slider

```ts
slider.addEventListener("input", e => {
  scene.environmentIntensity = parseFloat(e.target.value);
});
```

## ۲. Toggle

```ts
let envEnabled = true;
window.addEventListener("keydown", e => {
  if (e.key === "e") {
    envEnabled = !envEnabled;
    scene.environment = envEnabled ? envMap : null;
  }
});
```

## ۳. Custom env

```ts
function createCustomEnv() {
  const envScene = new THREE.Scene();
  const panels = [
    { pos: [0, 10, 0], rot: [Math.PI/2, 0, 0], color: 0xffffff },
    { pos: [-10, 0, 0], rot: [0, Math.PI/2, 0], color: 0xffaa44 },
    { pos: [10, 0, 0], rot: [0, -Math.PI/2, 0], color: 0x4488ff },
  ];
  for (const p of panels) {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
    );
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
  }
  return envScene;
}
```

## ۴. Multiple env maps

```ts
const env1 = pmrem.fromScene(envScene1).texture;
const env2 = pmrem.fromScene(envScene2).texture;
// Cross-fade via environmentIntensity or custom shader
```

## ۵. HDRI loader

```ts
fileInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  const url = URL.createObjectURL(file);
  const tex = await loadHDRI(url, renderer);
  scene.environment = tex;
});
```

## ۶. Per-material intensity

```ts
materials.forEach((mat, i) => {
  mat.envMapIntensity = 0.5 + (i % 3) * 0.5; // 0.5, 1.0, 1.5
});
```

## ۷. Dynamic env

```ts
// Render scene to cubemap each frame (expensive!)
const cubeCamera = new THREE.CubeCamera(0.1, 100, 256);
cubeCamera.update(renderer, scene);
scene.environment = cubeCamera.renderTarget.texture;
```
