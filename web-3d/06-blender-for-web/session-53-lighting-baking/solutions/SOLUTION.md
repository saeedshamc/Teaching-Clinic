# راه‌حل تمرین‌های جلسهٔ ۵۳

## ۱. Three-point

```python
setup_three_point_lighting()
# Key: (3,-3,5) energy=200
# Fill: (-3,-2,3) energy=100
# Rim: (0,3,4) energy=150
```

## ۲. AO bake

```python
bake_ambient_occlusion(obj, "ao.png")
# Uses Cycles, 64 samples, 1024x1024
```

## ۳. Diffuse bake

```python
bake_diffuse(obj, "diffuse.png")
# Bakes color + lighting
```

## ۴. Lightmap UVs

```python
# Create UV2 layer
mesh.uv_layers.new(name="UVMap_Lightmap")
# Unwrap with margin=0.05
# No overlaps
```

## ۵. Environment

```python
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.image = bpy.data.images.load("hdri.exr")
```

## ۶. Multi-object

```python
for obj in scene_objects:
    bake_ambient_occlusion(obj, f"{obj.name}_ao.png")
```

## ۷. Optimization

```python
# Try 512, 1024, 2048 — find sweet spot
# Check file size vs quality
```

## 8. Animated bake

```python
# Bake to vertex colors or texture atlas
# Or use shape keys for animation
```
