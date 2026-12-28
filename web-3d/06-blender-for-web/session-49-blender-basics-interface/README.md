# جلسهٔ ۴۹ — Blender Basics برای Web Developers

## اهداف

- Blender interface و navigation را بشناسید.
- Headless mode برای automation.
- glTF export setup.
- Web export checklist.

## پیش‌نیاز

جلسهٔ ۴۱ (gltf-structure), جلسهٔ ۴۲ (loading)

## مدت

۱٫۵ ساعت

## ⚠️ Verification Status

**Blender در این محیط نصب نیست** — اسکریپت‌ها و کدها ارائه شده‌اند ولی اجرا verify نشده. کاربر باید `blender -b -P script.py` را روی سیستم خودش اجرا کند.

## تئوری

### Blender Interface

| Panel | Purpose | Web Relevance |
|---|---|---|
| 3D Viewport | Main workspace | Modeling, scene setup |
| Outliner | Scene hierarchy | Scene graph |
| Properties | Object/material settings | PBR materials |
| Timeline | Animation | glTF animations |
| UV Editor | Texture coords | Texture mapping |
| Shader Editor | Node materials | Principled BSDF |

### Navigation

- **Middle Mouse**: Orbit
- **Shift + Middle Mouse**: Pan
- **Scroll**: Zoom
- **Numpad 1/3/7**: Front/Side/Top
- **Tab**: Edit mode

### Headless Mode

```bash
blender -b -P script.py
# -b = background (no UI)
# -P = run Python script
```

### Web Export

```python
bpy.ops.export_scene.gltf(
    filepath="model.glb",
    export_format='GLB',
    export_apply=True,
    export_yup=True,
)
```

## کد مهم

```python
# Create geometry without UI
bpy.ops.mesh.primitive_cube_add(size=2, location=(0,0,1))
obj = bpy.context.active_object

# PBR material
mat = bpy.data.materials.new(name="Material")
mat.use_nodes = True
bsdf = mat.node_tree.nodes.get("Principled BSDF")
bsdf.inputs["Base Color"].default_value = (0.8, 0.2, 0.2, 1.0)
bsdf.inputs["Roughness"].default_value = 0.5

# Export for web
bpy.ops.export_scene.gltf(filepath="model.glb", export_format='GLB')
```

## اشتباهات رایج

- ❌ Export بدون apply modifiers → wrong geometry.
- ❌ Wrong scale — Blender unit ≠ meter.
- ❌ Cameras/lights در export → unnecessary data.
- ❌ فراموش Y-up → model upside down.

## Design Notes

- Blender برای asset creation — Three.js برای rendering.
- PBR workflow match می‌کند — Principled BSDF → MeshStandardMaterial.
- Headless برای CI/CD — reproducible builds.
- glTF native format — no conversion needed.

## جمع‌بندی

- Blender interface → 3D modeling.
- Headless Python → automation.
- glTF export → web-ready.

## جلسهٔ بعد

جلسهٔ ۵۰ — Modeling و Modifiers.

## لینک‌ها

- جلسهٔ ۵۰ — modeling/modifiers
- جلسهٔ ۴۱ — gltf-structure
- جلسهٔ ۴۲ — loading models
