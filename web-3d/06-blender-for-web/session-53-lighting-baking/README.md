# جلسهٔ ۵۳ — Lighting و Baking

## اهداف

- Light setup برای web scenes.
- Three-point lighting.
- Baking: AO، diffuse، normal maps.
- Lightmap UV requirements.

## پیش‌نیاز

جلسهٔ ۵۲ (pbr-materials), جلسهٔ ۵۱ (uv-unwrapping)

## مدت

۲ ساعت

## ⚠️ Verification Status

Blender نصب نیست — اسکریپت‌ها ارائه شده، manual verification لازم.

## تئوری

### Three-Point Lighting

| Light | Purpose | Intensity | Position |
|---|---|---|---|
| Key | Main light | 100% | 45° above, side |
| Fill | Fill shadows | 50% | Opposite side |
| Rim | Edge definition | 75% | Behind subject |

### Baking Types

| Type | What | Use For |
|---|---|---|
| AO | Contact shadows | Cheap depth |
| Diffuse | Color + lighting | Static scenes |
| Normal | High-poly detail | Surface detail |
| Combined | All-in-one | Legacy |

### Lightmap UVs

- **UV2 channel** — separate from texture UVs.
- **No overlaps** — critical for lightmaps.
- **Larger margin** — 5% minimum.
- **Resolution** — 2048+ for quality.

### Baking Workflow

1. UV unwrap for lightmap (UV2)
2. Setup lights
3. Bake to texture
4. Apply baked texture to material

## کد مهم

```python
# Three-point lighting
key = create_area_light("Key", energy=200, location=(3,-3,5))
fill = create_area_light("Fill", energy=100, location=(-3,-2,3))
rim = create_area_light("Rim", energy=150, location=(0,3,4))

# Bake AO
img = bpy.data.images.new("AO", width=1024, height=1024)
tex_node.image = img
bpy.ops.object.bake(type='AO', margin=16)
```

## اشتباهات رایج

- ❌ Bake بدون UV2 → wrong channel.
- ❌ Overlapping lightmap UVs → artifacts.
- ❌ Bake resolution کم → blurry lightmaps.
- ❌ فراموش color space → wrong colors.

## Design Notes

- Baking برای static scenes — huge performance win.
- AO bake حتی بدون lightmaps — cheap realism.
- Three-point برای portraits — classic setup.
- World lighting برای ambient — fill shadows.

## جمع‌بندی

- Three-point = classic lighting.
- Baking = precomputed lighting.
- UV2 for lightmaps — separate channel.

## جلسهٔ بعد

جلسهٔ ۵۴ — Rigging و Animation Basics.

## لینک‌ها

- جلسهٔ ۵۴ — rigging/animation
- جلسهٔ ۵۲ — pbr-materials
- جلسهٔ ۵۱ — uv-unwrapping
