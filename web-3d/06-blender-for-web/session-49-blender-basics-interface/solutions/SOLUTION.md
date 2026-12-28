# راه‌حل تمرین‌های جلسهٔ ۴۹

## ۱. Install

```bash
# Download from blender.org
# Verify: blender --version
```

## ۲. First model

```
1. Open Blender
2. Delete default cube (X → Delete)
3. Add cube (Shift+A → Mesh → Cube)
4. Scale (S → 2)
5. File → Export → glTF 2.0 (.glb)
```

## ۳. Headless script

```python
import bpy
bpy.ops.mesh.primitive_cube_add(size=2)
obj = bpy.context.active_object
mat = bpy.data.materials.new("Mat")
obj.data.materials.append(mat)
bpy.ops.export_scene.gltf(filepath="cube.glb", export_format='GLB')
```

## ۴. Scene setup

```python
# Ground plane
bpy.ops.mesh.primitive_plane_add(size=20)
# Object
bpy.ops.mesh.primitive_cube_add(size=2, location=(0,0,1))
# Light
bpy.ops.object.light_add(type='AREA', location=(5,5,5))
```

## ۵. Automation

```python
for i in range(5):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(i*2, 0, 0.5))
bpy.ops.export_scene.gltf(filepath="batch.glb")
```

## 6. Material

```python
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.8, 0.2, 0.2, 1)
bsdf.inputs["Metallic"].default_value = 0.0
bsdf.inputs["Roughness"].default_value = 0.5
```

## ۷. CI

```yaml
- name: Blender export
  run: |
    blender -b -P scripts/export_model.py
    git add models/*.glb
    git commit -m "Update models"
```

## ۸. Batch

```python
import os
models = ["model1.blend", "model2.blend", "model3.blend"]
for m in models:
    bpy.ops.wm.open_mainfile(filepath=m)
    bpy.ops.export_scene.gltf(filepath=m.replace(".blend", ".glb"))
```
