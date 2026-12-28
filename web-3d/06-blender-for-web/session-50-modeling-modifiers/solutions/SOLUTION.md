# راه‌حل تمرین‌های جلسهٔ ۵۰

## ۱. Table

```python
# Top with bevel
bpy.ops.mesh.primitive_cube_add(size=1, location=(0,0,0.75))
top = bpy.context.active_object
top.scale = (1.5, 1.0, 0.05)
bevel = top.modifiers.new("Bevel", 'BEVEL')
bevel.width = 0.02

# 4 legs
for x in [-1.3, 1.3]:
    for y in [-0.8, 0.8]:
        bpy.ops.mesh.primitive_cylinder_add(radius=0.05, depth=0.75, location=(x,y,0.375))
```

## ۲. Tree

```python
bpy.ops.mesh.primitive_cylinder_add(radius=0.15, depth=1.5)
bpy.ops.mesh.primitive_ico_sphere_add(radius=0.8, subdivisions=1, location=(0,0,2))
```

## ۳. Fence

```python
post = create_post()
array = post.modifiers.new("Posts", 'ARRAY')
array.count = 10
array.relative_offset_displace = (0.5, 0, 0)
```

## ۴. Mirror

```python
mirror = obj.modifiers.new("Mirror", 'MIRROR')
mirror.use_axis[0] = True  # X axis
mirror.use_clip = True
```

## ۵. LOD

```python
# Copy object, apply different decimate ratios
decimate = obj.modifiers.new("LOD1", 'DECIMATE')
decimate.ratio = 0.5
```

## ۶. Prop

```python
# Bookshelf: cube + array of shelves + books
# Chair: seat + back + legs with bevel
```

## ۷. City

```python
# Grid of buildings with random heights
for x in range(10):
    for y in range(10):
        height = random.uniform(5, 30)
        create_building(x*5, y*5, height)
```

## ۸. Optimization

```python
def auto_decimate(obj, target_tris):
    current = len(obj.data.polygons) * 2
    ratio = target_tris / current
    decimate = obj.modifiers.new("Decimate", 'DECIMATE')
    decimate.ratio = ratio
```
