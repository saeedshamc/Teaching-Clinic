# راه‌حل تمرین‌های جلسهٔ ۵۸

## ۱. Simple script

```python
import bpy
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
bpy.ops.mesh.primitive_cube_add()
bpy.ops.export_scene.gltf(filepath="cube.glb", export_format='GLB')
```

## ۲. Headless

```bash
blender -b -P script.py
```

## ۳. Grid

```python
import bpy
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
count = 10
for i in range(count):
    for j in range(count):
        bpy.ops.mesh.primitive_cube_add(location=(i*2, j*2, 0))
        bpy.context.active_object.scale = (0.5, 0.5, 0.5)
bpy.ops.export_scene.gltf(filepath="grid.glb", export_format='GLB')
```

## ۴. Terrain

```python
import bpy, math
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
bpy.ops.mesh.primitive_grid_add(x_subdivisions=50, y_subdivisions=50)
terrain = bpy.context.active_object
for v in terrain.data.vertices:
    x, y = v.co.x, v.co.y
    v.co.z = math.sin(x * 0.5) * math.cos(y * 0.5) * 2
bpy.ops.export_scene.gltf(filepath="terrain.glb", export_format='GLB')
```

## ۵. Scatter

```python
import bpy, random
random.seed(42)  # Reproducible
for i in range(100):
    x, y, z = random.uniform(-10,10), random.uniform(-10,10), random.uniform(0,5)
    bpy.ops.mesh.primitive_ico_sphere_add(location=(x,y,z))
    bpy.context.active_object.scale = (random.uniform(0.5,1.5),)*3
```

## ۶. Materials

```python
mat = bpy.data.materials.new(name="Mat")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (random.random(), random.random(), random.random(), 1)
```

## ۷. Pipeline

```bash
# script.py
blender -b -P script.py -- --count 10 --seed 42
# Then optimize with gltf-transform
```

## ۸. Args

```python
import sys, bpy
args = sys.argv[sys.argv.index("--")+1:]
count = int(args[args.index("--count")+1]) if "--count" in args else 10
```
