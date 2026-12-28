# راه‌حل تمرین‌های جلسهٔ ۵۱

## ۱. Smart UV

```python
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.02)
```

## ۲. Cube project

```python
bpy.ops.uv.cube_project(cube_size=1.0)
```

## ۳. Cylinder

```python
bpy.ops.uv.cylinder_project(direction='ALIGN_TO_OBJECT',
                             radius=1.0, correct_aspect=True)
```

## ۴. Manual seams

```python
# Select edges to cut
bpy.ops.mesh.mark_seam()
# Then unwrap
bpy.ops.uv.unwrap(method='ANGLE_BASED', margin=0.02)
```

## ۵. Character UV

```python
# Mark seams at natural boundaries (armpits, neck, etc.)
# Unwrap each part separately
# Pack islands efficiently
```

## ۶. Quality check

```python
uv_data = mesh.uv_layers.active.data
min_u = min(v.uv.x for v in uv_data)
max_u = max(v.uv.x for v in uv_data)
coverage = max_u - min_u
# Check for overlaps with UV editor overlay
```

## ۷. Lightmap UVs

```python
# Create second UV layer
mesh.uv_layers.new(name="UVMap_Lightmap")
# Unwrap with larger margin (0.05)
# No overlaps allowed
```

## 8. Texture paint

```python
# In Texture Paint mode
# Paint directly on 3D model
# UVs guide the painting
```
