# راه‌حل تمرین‌های جلسهٔ ۵۹

## ۱. Spec check

```ts
const result = checkProductSpec({
  polygons: 30000, textures: 3, fileSizeMB: 3,
  hasUV: true, hasPBR: true, hasAnimation: false,
});
```

## ۲. Camera

```ts
const camera = new PerspectiveCamera(35, aspect, 0.1, 100);
camera.position.set(0, 0, 5);
```

## ۳. Optimize

```python
# Blender
mod = obj.modifiers.new('Decimate', 'DECIMATE')
mod.ratio = 0.5
# Export with Draco
bpy.ops.export_scene.gltf(use_selection=True, export_draco_mesh_compression_enable=True)
```

## ۴. Lighting

```ts
const key = new DirectionalLight(0xffffff, 2);
key.position.set(5, 5, 5);
const fill = new DirectionalLight(0xffffff, 0.5);
fill.position.set(-5, 3, 5);
const rim = new DirectionalLight(0xffffff, 1);
rim.position.set(0, 5, -5);
```

## ۵. Interactive

```ts
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.autoRotate = false;
```

## ۶. Color picker

```ts
// Store material variants
const variants = {
  red: new Color(0xff0000),
  blue: new Color(0x0000ff),
  green: new Color(0x00ff00),
};
// On select, update material color
```

## ۷. Exploded view

```ts
// Store original positions
const parts = model.children.map(c => ({ obj: c, pos: c.position.clone() }));
// On explode, move parts apart
parts.forEach((p, i) => {
  p.obj.position.copy(p.pos).add(new Vector3(0, i * 0.5, 0));
});
```

## ۸. AR

```ts
// WebXR session
const session = await navigator.xr.requestSession('immersive-ar', {
  requiredFeatures: ['hit-test']
});
```
