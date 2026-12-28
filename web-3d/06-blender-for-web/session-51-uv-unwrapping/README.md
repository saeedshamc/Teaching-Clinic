# جلسهٔ ۵۱ — UV Unwrapping

## اهداف

- UV unwrap methods برای web.
- Smart UV Project vs manual.
- Seams و island packing.
- UV quality checks.

## پیش‌نیاز

جلسهٔ ۵۰ (modeling), جلسهٔ ۴۶ (textures)

## مدت

۲ ساعت

## ⚠️ Verification Status

Blender نصب نیست — اسکریپت‌ها ارائه شده، manual verification لازم.

## تئوری

### UV Unwrap Methods

| Method | Best For | Pros | Cons |
|---|---|---|---|
| Smart Project | General | Automatic | Many islands |
| Cube Project | Hard surfaces | Clean | Distortion |
| Cylinder | Cylindrical | Good fit | Pole distortion |
| Sphere | Spherical | Even | Pole seam |
| Manual | Hero assets | Best quality | Time |

### UV Workflow

1. **Mark seams** — where to cut
2. **Unwrap** — project to 2D
3. **Arrange islands** — pack efficiently
4. **Check quality** — coverage, overlaps

### UV Quality

- **Coverage**: >80% ideal — use texture space.
- **No overlaps**: critical — texture bleeding.
- **Island size**: not too small — texture waste.
- **Margin**: 2-5% — prevent mipmap bleeding.

## کد مهم

```python
# Smart UV project
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.02)

# Cube projection
bpy.ops.uv.cube_project(cube_size=1.0)

# Pack islands
bpy.ops.uv.pack_islands(margin=0.02, rotate=True, scale=True)

# Check UV stats
uv_layer = obj.data.uv_layers.active.data
min_u = min(v.uv.x for v in uv_layer)
max_u = max(v.uv.x for v in uv_layer)
```

## اشتباهات رایج

- ❌ Overlapping UVs → texture bleeding.
- ❌ Margin خیلی کم → mipmap artifacts.
- ❌ UV coverage کم → wasted texture space.
- ❌ Manual unwrap بدون plan → messy islands.

## Design Notes

- Smart UV برای quick — most cases.
- Manual برای hero assets — quality matters.
- Cube projection برای architecture — clean lines.
- UV2 برای lightmaps — separate channel.

## جمع‌بندی

- UV unwrap = 3D → 2D texture mapping.
- Smart/cube/cylinder برای different shapes.
- No overlaps + good coverage = quality.

## جلسهٔ بعد

جلسهٔ ۵۲ — PBR Materials در Blender.

## لینک‌ها

- جلسهٔ ۵۲ — PBR materials
- جلسهٔ ۴۶ — textures/baking
- جلسهٔ ۴۹ — blender-basics
