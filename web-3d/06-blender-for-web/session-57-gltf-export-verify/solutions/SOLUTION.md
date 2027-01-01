# راه‌حل تمرین‌های جلسهٔ ۵۷

## ۱. Export

```python
bpy.ops.export_scene.gltf(
    filepath="model.glb",
    export_format='GLB',
    export_apply=True,
    export_yup=True,
    export_cameras=False,
    export_lights=False,
)
```

## ۲. Verify

```ts
const model = await loadModel("model.glb");
const result = verifyThreeJSModel({
  meshes: model.meshes.length,
  materials: model.materials.length,
  textures: model.textures.length,
  animations: model.animations.length,
  boundingBox: model.boundingBox,
});
```

## ۳. Black materials

```python
# Check texture color space
img.colorspace_settings.name = 'sRGB'  # for color textures
img.colorspace_settings.name = 'Non-Color'  # for normal/roughness
```

## ۴. Animations

```python
bpy.ops.export_scene.gltf(
    export_animations=True,
    export_animation_mode='ACTIONS',
    export_force_sampling=True,
)
```

## ۵. Multi-object

```python
# Select all objects
bpy.ops.object.select_all(action='SELECT')
# Export preserves hierarchy
```

## ۶. Packing

```python
bpy.ops.file.pack_all()
# Or: File → External Data → Pack All
```

## ۷. Pipeline

```bash
# 1. Optimize (decimate, clean)
# 2. Export GLB
# 3. Load in Three.js
# 4. Verify checklist
```

## 8. Batch

```python
import os
for f in os.listdir("models"):
    if f.endswith(".blend"):
        bpy.ops.wm.open_mainfile(filepath=f"models/{f}")
        bpy.ops.export_scene.gltf(filepath=f"export/{f}.glb")
```
