# جلسهٔ ۵۵ — Geometry Nodes Basics

## اهداف

- Geometry Nodes برای procedural generation.
- Scatter، instancing، curve-based generation.
- Node groups برای reusable systems.
- Export procedural geometry to glTF.

## پیش‌نیاز

جلسهٔ ۵۴ (rigging), جلسهٔ ۵۰ (modeling)

## مدت

۲ ساعت

## ⚠️ Verification Status

Blender نصب نیست — اسکریپت‌ها ارائه شده، manual verification لازم.

## تئوری

### Geometry Nodes

Node-based procedural geometry — non-destructive، parametric.

### Core Nodes

| Node | Purpose | Use For |
|---|---|---|
| Distribute Points | Scatter on surface | Forests, crowds |
| Instance on Points | Place objects | Trees, props |
| Realize Instances | To real geometry | Export, boolean |
| Transform | Move/rotate/scale | Positioning |
| Curve to Points | Curve → points | Fences, paths |
| Mesh Line | Line of vertices | Ropes, wires |
| Set Position | Move vertices | Terrain, waves |

### Procedural Patterns

| Pattern | Nodes | Example |
|---|---|---|
| Scatter | Distribute + Instance | Forest, rocks |
| Fence | CurveToPoints + Instance | Fence posts |
| Terrain | MeshLine + SetPosition + Noise | Hills, waves |
| Wall | MeshLine + Instance | Brick walls |

### Workflow

1. Create base geometry (plane, curve)
2. Add Geometry Nodes modifier
3. Build node tree
4. Apply modifier → export

## کد مهم

```python
# Create node group
node_group = bpy.data.node_groups.new("ForestGen", 'GeometryNodeTree')

# Distribute points
distribute = nodes.new('GeometryNodeDistributePointsOnFaces')
distribute.inputs["Density"].default_value = 10.0

# Instance on points
instance = nodes.new('GeometryNodeInstanceOnPoints')

# Connect
links.new(input_geo.outputs["Geometry"], distribute.inputs["Mesh"])
links.new(distribute.outputs["Points"], instance.inputs["Points"])
links.new(cube.outputs["Mesh"], instance.inputs["Instance"])
```

## اشتباهات رایج

- ❌ فراموش Realize Instances → export fails.
- ❌ Node group بدون interface → no input/output.
- ❌ Density خیلی بالا → performance issues.
- ❌ Apply modifier قبل از export → broken.

## Design Notes

- Procedural برای variety — infinite combinations.
- Scatter برای natural scenes — forests, rocks.
- Curve-based برای paths — fences, roads.
- Realize برای export — instances → real geometry.

## جمع‌بندی

- Geometry Nodes = procedural generation.
- Scatter + Instance = forests, crowds.
- Curve to Points = paths, fences.
- Realize = export-ready geometry.

## جلسهٔ بعد

فاز ۵ — Blender II + Shaders I (جلسات ۵۶–۶۹).

## لینک‌ها

- جلسهٔ ۵۰ — modeling/modifiers
- جلسهٔ ۴۹ — blender-basics
- جلسهٔ ۷۱ — procedural textures (فاز ۶)
