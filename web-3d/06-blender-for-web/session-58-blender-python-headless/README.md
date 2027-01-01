# جلسهٔ ۵۸ — Blender Python Headless

## اهداف

- bpy scripting basics.
- Headless mode (`blender -b -P`).
- Procedural asset generation.
- Reproducible builds.

## پیش‌نیاز

جلسهٔ ۵۷ (gltf-export), جلسهٔ ۵۵ (geometry nodes)

## مدت

۱٫۵ ساعت

## ⚠️ Verification Status

Blender نصب نیست — scripts و code ارائه شده، manual verification لازم.

## تئوری

### Headless Mode

```bash
# Run script without GUI
blender -b -P script.py

# With arguments
blender -b -P script.py -- --output model.glb --count 10

# Background + factory startup
blender -b --factory-startup -P script.py
```

### Script Structure

```python
import bpy

# 1. Clean scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()

# 2. Create
bpy.ops.mesh.primitive_cube_add()
cube = bpy.context.active_object

# 3. Modify
cube.scale = (2, 1, 1)

# 4. Export
bpy.ops.export_scene.gltf(filepath="model.glb", export_format='GLB')
```

### bpy Basics

```python
# Objects
obj = bpy.context.active_object
obj.location = (x, y, z)
obj.rotation_euler = (rx, ry, rz)
obj.scale = (sx, sy, sz)

# Data
mesh = obj.data
mesh.vertices[i].co.x = value

# Materials
mat = bpy.data.materials.new(name="Mat")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (r, g, b, 1)
```

### Procedural Generation

```python
import random

# Grid of objects
for i in range(10):
    for j in range(10):
        bpy.ops.mesh.primitive_cube_add(location=(i*2, j*2, 0))
        cube = bpy.context.active_object
        cube.scale = (0.5, 0.5, 0.5)

# Random scatter
for i in range(100):
    x = random.uniform(-10, 10)
    y = random.uniform(-10, 10)
    bpy.ops.mesh.primitive_ico_sphere_add(location=(x, y, 0))
```

## کد مهم

```python
# Generate terrain procedurally
import bpy
import math

bpy.ops.mesh.primitive_grid_add(x_subdivisions=50, y_subdivisions=50)
terrain = bpy.context.active_object

for v in terrain.data.vertices:
    x, y = v.co.x, v.co.y
    v.co.z = math.sin(x * 0.5) * math.cos(y * 0.5) * 2

bpy.ops.export_scene.gltf(filepath="terrain.glb", export_format='GLB')
```

## اشتباهات رایج

- ❌ فراموش clean scene → objects accumulate.
- ❌ Wrong context → use `bpy.context.active_object`.
- ❌ No apply transform → scale issues in export.
- ❌ Hardcoded paths → use relative or args.

## Design Notes

- Headless = reproducible — same script = same output.
- Procedural = parametric — change params, regenerate.
- Clean scene first — avoid accumulation.
- Apply transforms before export — clean data.

## جمع‌بندی

- bpy = Blender Python API.
- Headless mode = automation.
- Procedural generation = parametric assets.
- Reproducible builds = version control friendly.

## جلسهٔ بعد

جلسهٔ ۵۹ — Product Viewer Assets.

## لینک‌ها

- جلسهٔ ۵۷ — gltf-export-verify
- جلسهٔ ۵۵ — geometry-nodes-basics
- جلسهٔ ۵۳ — lighting-baking
