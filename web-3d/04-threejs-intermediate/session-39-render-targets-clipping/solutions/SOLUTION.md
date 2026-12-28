# راه‌حل تمرین‌های جلسهٔ ۳۹

## ۱. Mirror

```ts
const rt = new THREE.WebGLRenderTarget(512, 512);
const mirrorCam = camera.clone();
mirrorCam.position.y = -camera.position.y;
renderer.setRenderTarget(rt);
renderer.render(scene, mirrorCam);
renderer.setRenderTarget(null);
floor.material.map = rt.texture;
```

## ۲. Clipping

```ts
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
material.clippingPlanes = [plane];
renderer.localClippingEnabled = true;
```

## ۳. Clipping box

```ts
const planes = createClippingBox(
  new THREE.Vector3(-5, -5, -5),
  new THREE.Vector3(5, 5, 5)
);
material.clippingPlanes = planes;
```

## ۴. Stencil mask

```ts
const mask = createStencilMask(circleGeo, 1);
scene.add(mask);
contentMaterial.stencilFunc = THREE.EqualStencilFunc;
contentMaterial.stencilRef = 1;
```

## ۵. Portal

```ts
const portalRT = new THREE.WebGLRenderTarget(512, 512);
// Render scene B through portal camera
// Display on portal mesh
```

## ۶. Multi-pass

```ts
const passes = [
  { scene: mainScene, camera: mainCam, target: null },
  { scene: miniScene, camera: miniCam, target: rt },
];
executeRenderPasses(renderer, passes);
```

## ۷. Recursive mirror

```ts
// Limit recursion depth — render mirror in mirror once
// Or use lower res for nested reflections
```

## ۸. Stencil animation

```ts
mask.position.x = Math.sin(time) * 5;
// Or animate stencil ref value
```
