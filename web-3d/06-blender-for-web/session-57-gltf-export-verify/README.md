# جلسهٔ ۵۷ — glTF Export و Verify در Three.js

## اهداف

- Blender glTF export settings درست.
- Export problems و solutions.
- Three.js verification checklist.
- Common export issues.

## پیش‌نیاز

جلسهٔ ۵۶ (topology), جلسهٔ ۴۲ (loading models)

## مدت

۱٫۵ ساعت

## ⚠️ Verification Status

Blender نصب نیست — settings و code ارائه شده، manual verification لازم.

## تئوری

### Export Settings

```python
bpy.ops.export_scene.gltf(
    filepath="model.glb",
    export_format='GLB',
    export_apply=True,      # Apply modifiers
    export_yup=True,        # Y-up (glTF standard)
    export_texcoords=True,  # UVs
    export_cameras=False,   # Don't export cameras
    export_lights=False,    # Don't export lights
    export_animations=True,
    export_animation_mode='ACTIONS',
    export_force_sampling=True,
)
```

### Common Problems

| Problem | Cause | Solution |
|---|---|---|
| Black materials | Wrong color space | sRGB for color textures |
| Upside down | Y-up not set | export_yup=True |
| Missing textures | Not packed | Pack images first |
| Broken animations | Wrong export mode | ACTIONS + force_sampling |
| Huge file | No optimization | Compress textures, Draco |
| Wrong scale | Blender units | Set to meters, apply scale |

### Three.js Verification

```ts
const model = await loadModel("model.glb");
// Check:
// - meshes.length > 0
// - materials.length > 0
// - textures.length > 0
// - boundingBox reasonable
// - animations play
```

## کد مهم

```ts
// Verify model
const result = verifyThreeJSModel({
  meshes: model.meshes.length,
  materials: model.materials.length,
  textures: model.textures.length,
  animations: model.animations.length,
  boundingBox: model.boundingBox,
});
```

## اشتباهات رایج

- ❌ export_cameras=True → unnecessary data.
- ❌ export_lights=True → handle in Three.js.
- ❌ فراموش pack images → missing textures.
- ❌ Wrong color space → washed out colors.

## Design Notes

- GLB for single file — easier CDN.
- Apply modifiers — clean geometry.
- Y-up mandatory — glTF standard.
- No cameras/lights — Three.js handles.

## جمع‌بندی

- Correct settings = clean export.
- Verify in Three.js — catch issues early.
- Common problems have known solutions.

## جلسهٔ بعد

جلسهٔ ۵۸ — Blender Python Headless.

## لینک‌ها

- جلسهٔ ۴۲ — loading models
- جلسهٔ ۵۶ — topology
- جلسهٔ ۴۹ — blender-basics
