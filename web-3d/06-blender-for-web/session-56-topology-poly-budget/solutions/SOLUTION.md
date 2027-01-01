# راه‌حل تمرین‌های جلسهٔ ۵۶

## ۱. Analysis

```python
stats = analyze_mesh(obj)
print(f"Verts: {stats['vertices']}, Tris: {stats['triangles']}")
```

## ۲. Decimate

```python
decimate_mesh(obj, ratio=0.5)
# Applies DECIMATE modifier, returns new stats
```

## ۳. Budget

```python
result = check_web_budget(obj, "character")
# Checks against 50K tris, 25K verts
```

## ۴. LOD

```python
for ratio in [1.0, 0.5, 0.25]:
    lod_obj = obj.copy()
    decimate_mesh(lod_obj, ratio)
    # Name: obj_lod0, obj_lod1, obj_lod2
```

## ۵. Clean topology

```python
remove_doubles(obj, threshold=0.0001)
# Merge vertices within threshold
# Fix non-manifold edges manually
```

## 6. Auto-optimize

```python
def auto_optimize(obj, category):
    stats = analyze_mesh(obj)
    budget = check_web_budget(obj, category)
    if not budget["within_budget"]:
        ratio = budget_tris / stats["triangles"]
        decimate_mesh(obj, ratio)
    return check_web_budget(obj, category)
```

## 7. Progressive LOD

```python
# 5 levels: 100%, 75%, 50%, 25%, 10%
# Smooth transitions in Three.js LOD
```

## 8. Topology analysis

```python
# Edge valence: how many edges per vertex
# Edge flow: direction of edge loops
# Distortion: UV stretching
```
