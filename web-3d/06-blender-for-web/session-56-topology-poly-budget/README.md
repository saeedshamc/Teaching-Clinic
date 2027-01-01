# جلسهٔ ۵۶ — Topology و Polygon Budgets

## اهداف

- Mesh topology analysis — vertices، edges، faces، triangles.
- Polygon budgets برای web.
- Decimation و optimization.
- LOD generation strategy.

## پیش‌نیاز

جلسهٔ ۵۵ (geometry-nodes), جلسهٔ ۵۰ (modeling)

## مدت

۱٫۵ ساعت

## ⚠️ Verification Status

Blender نصب نیست — اسکریپت‌ها ارائه شده، manual verification لازم.

## تئوری

### Polygon Budgets

| Category | Max Triangles | Max Vertices | LOD Levels |
|---|---|---|---|
| hero | 100K | 50K | 3 |
| character | 50K | 25K | 3 |
| prop | 10K | 5K | 2 |
| environment | 200K | 100K | 2 |
| ui | 1K | 500 | 1 |

### Mesh Analysis

- **Vertices**: points in mesh.
- **Edges**: connections between vertices.
- **Faces**: polygons (quads/tris/n-gons).
- **Triangles**: actual GPU triangles (n-gon = n-2 tris).
- **Non-manifold**: edges with >2 faces — problematic.

### Decimation

- Reduce polygon count while preserving shape.
- `DECIMATE` modifier with ratio.
- Collapse triangulate برای clean topology.

### LOD Strategy

```
LOD0: Full detail (100%)
LOD1: 50% detail — medium distance
LOD2: 25% detail — far distance
LOD3: Billboard — very far
```

## کد مهم

```python
# Analyze mesh
stats = analyze_mesh(obj)
# → { vertices: 50000, edges: 75000, faces: 25000, triangles: 50000 }

# Decimate
mod = obj.modifiers.new("Decimate", 'DECIMATE')
mod.ratio = 0.5

# Check budget
result = check_web_budget(obj, "prop")
# → { within_budget: false, issues: ["Triangles 50000 > 10000"] }
```

## اشتباهات رایج

- ❌ Non-manifold geometry → export issues.
- ❌ N-gons بدون triangulate → inconsistent rendering.
- ❌ Decimate بدون visual check → quality loss.
- ❌ Polygon budget ignore → performance issues.

## Design Notes

- Low-poly برای web — stylized or realistic.
- Decimate برای optimization — not for hero assets.
- LOD برای distance-based quality.
- Triangle count مهم‌تر از vertex count.

## جمع‌بندی

- Analyze قبل از optimize — know your mesh.
- Budgets per category — performance targets.
- Decimate for optimization — preserve shape.
- LOD for distance — progressive detail.

## جلسهٔ بعد

جلسهٔ ۵۷ — glTF Export و Verify در Three.js.

## لینک‌ها

- جلسهٔ ۵۷ — gltf-export-verify
- جلسهٔ ۵۰ — modeling/modifiers
- جلسهٔ ۴۶ — textures/baking
