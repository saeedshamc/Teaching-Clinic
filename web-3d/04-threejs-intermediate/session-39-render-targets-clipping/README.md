# جلسهٔ ۳۹ — Render Targets، Clipping و Stencil

## اهداف

- `WebGLRenderTarget` برای off-screen rendering.
- Clipping planes برای cutaway effects.
- Stencil buffer برای masking و portals.
- Multi-pass rendering techniques.

## پیش‌نیاز

جلسهٔ ۳۲ (post-processing), جلسهٔ ۱۵ (BufferGeometry)

## مدت

۲ ساعت

## تئوری

### WebGLRenderTarget

Render به texture به‌جای screen — برای mirrors، portals، post-processing.

```ts
const rt = new THREE.WebGLRenderTarget(512, 512);
renderer.setRenderTarget(rt);
renderer.render(scene, camera);
renderer.setRenderTarget(null);
// rt.texture حالا قابل استفاده است
```

### Depth Texture

برای effects که depth لازم دارند (DOF، SSAO):

```ts
rt.depthTexture = new THREE.DepthTexture(w, h);
```

### Clipping Planes

قطع objects با planes — برای cutaway views، x-ray effects:

```ts
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
material.clippingPlanes = [plane];
renderer.localClippingEnabled = true;
```

### Stencil Buffer

Mask کردن pixels — فقط جایی که stencil value match است render کن:

```ts
// Mask: write stencil value
maskMaterial.stencilRef = 1;
maskMaterial.stencilZPass = THREE.ReplaceStencilOp;

// Content: only render where stencil = 1
contentMaterial.stencilFunc = THREE.EqualStencilFunc;
contentMaterial.stencilRef = 1;
```

## کد مهم

```ts
// Mirror
const rt = new THREE.WebGLRenderTarget(512, 512);
const mirrorCam = camera.clone();
renderer.setRenderTarget(rt);
renderer.render(scene, mirrorCam);
renderer.setRenderTarget(null);
mirrorMesh.material.map = rt.texture;

// Clipping box
const planes = createClippingBox(min, max);
material.clippingPlanes = planes;
```

## اشتباهات رایج

- ❌ فراموش renderer.setRenderTarget(null) → screen خالی.
- ❌ depthTexture بدون نیاز → waste memory.
- ❌ clippingPlanes روی material که نیاز ندارد → performance.
- ❌ stencil buffer روی همه render targets → waste.

## Design Notes

- Render targets برای real-time mirrors، portals، picture-in-picture.
- Clipping برای medical imaging، architecture cutaways.
- Stencil برای complex masking — بدون extra geometry.

## جمع‌بندی

- RenderTarget = render to texture.
- Clipping planes = cut geometry.
- Stencil = pixel-perfect masking.

## جلسهٔ بعد

جلسهٔ ۴۰ — Advanced Cameras و Scroll-Driven Scenes.

## لینک‌ها

- جلسهٔ ۴۰ — cameras/scroll
- جلسهٔ ۳۲ — post-processing
- جلسهٔ ۱۵ — BufferGeometry
