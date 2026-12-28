# جلسهٔ ۵۰ — Modeling و Modifiers

## اهداف

- Blender modeling tools برای web.
- Modifiers: Bevel، Array، Mirror، Subsurf، Solidify، Decimate.
- Polygon budgets.
- Apply modifiers قبل از export.

## پیش‌نیاز

جلسهٔ ۴۹ (blender-basics)

## مدت

۲ ساعت

## ⚠️ Verification Status

Blender نصب نیست — اسکریپت‌ها ارائه شده، manual verification لازم.

## تئوری

### Web Modifiers

| Modifier | Purpose | Web Use |
|---|---|---|
| BEVEL | Rounded edges | Product models |
| ARRAY | Repeat geometry | Fences, instancing |
| MIRROR | Symmetric | Characters, vehicles |
| SUBSURF | Smooth subdivision | Organic shapes |
| SOLIDIFY | Thickness | Cloth, paper |
| DECIMATE | Reduce polys | LOD, optimization |

### Polygon Budgets

| Category | Max Triangles | Max Vertices |
|---|---|---|
| hero | 100K | 50K |
| character | 50K | 25K |
| prop | 10K | 5K |
| environment | 200K | 100K |
| ui | 1K | 500 |

### Apply Before Export

Modifiers باید قبل از glTF export apply شوند — وگرنه geometry ناقص export می‌شود.

## کد مهم

```python
# Bevel modifier
bevel = obj.modifiers.new(name="Bevel", type='BEVEL')
bevel.width = 0.02
bevel.segments = 3

# Apply all before export
for mod in obj.modifiers:
    bpy.ops.object.modifier_apply(modifier=mod.name)
```

## اشتباهات رایج

- ❌ فراموش apply modifiers → broken export.
- ❌ Subsurf levels بالا → polygon explosion.
- ❌ Decimate بدون check → visible artifacts.
- ❌ Array بدون apply → only first instance exports.

## Design Notes

- Low-poly برای web — stylized یا realistic.
- Bevel برای realism — soft edges catch light.
- Mirror برای symmetric — save time.
- Decimate برای LOD — progressive detail.

## جمع‌بندی

- Modifiers برای non-destructive modeling.
- Apply قبل از export — mandatory.
- Polygon budgets برای performance.

## جلسهٔ بعد

جلسهٔ ۵۱ — UV Unwrapping.

## لینک‌ها

- جلسهٔ ۵۱ — UV unwrapping
- جلسهٔ ۴۹ — blender-basics
- جلسهٔ ۴۶ — textures/baking
