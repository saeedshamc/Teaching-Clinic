# راه‌حل تمرین‌های جلسهٔ ۵۵

## ۱. Scatter

```python
# Use create_procedural_forest pattern
# Density = 100 / plane_area
# Instance = cube
```

## ۲. Fence

```python
create_fence_line(length=20, post_spacing=2)
# Curve → points → cube instances
```

## ۳. Forest

```python
# Add random rotation node
random_rot = nodes.new('FunctionNodeRandomValue')
random_rot.data_type = 'FLOAT_VECTOR'
# Connect to instance rotation
```

## ۴. Terrain

```python
# Mesh grid + noise texture → set position
noise = nodes.new('ShaderNodeTexNoise')
set_pos = nodes.new('GeometryNodeSetPosition')
links.new(noise.outputs["Fac"], set_pos.inputs["Offset"])
```

## ۵. City

```python
# Grid points + random height buildings
# Instance = box with random scale
```

## 6. Rocks

```python
# Clustered distribution — multiple emitters
# Or use Poisson disk sampling
```

## 7. Furniture

```python
# Node group with inputs: height, width, depth
# Parameters control geometry
```

## 8. Animated

```python
# Animate density or instance scale over frames
# Use frame-dependent values
```
