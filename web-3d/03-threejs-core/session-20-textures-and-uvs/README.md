# جلسهٔ ۲۰ — Textures و UV Mapping

## اهداف

- `THREE.TextureLoader` و `CanvasTexture` را به‌کار ببرید.
- UV coordinates و wrapping modes را درک کنید.
- Procedural textures با canvas بسازید.
- Texture repeat/offset/rotation را تنظیم کنید.

## پیش‌نیاز

جلسهٔ ۱۵، ۱۶

## مدت

۱٫۵ ساعت

## تئوری

### UV Coordinates

هر vertex دو مقدار `u,v` ∈ [0,1] دارد که به texture pixel map می‌شوند.

```
(0,0) ────── (1,0)
  │           │
  │   texture │
  │           │
(0,1) ────── (1,1)
```

### Wrapping Modes

| Mode | رفتار |
|---|---|
| ClampToEdgeWrapping | لبه‌ها را تکرار می‌کند (stretch) |
| RepeatWrapping | tile می‌کند (پیشنهادی) |
| MirroredRepeatWrapping | tile + mirror |

### Texture Properties

```ts
tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
tex.repeat.set(2, 2);        // tile 2×2
tex.offset.set(0.5, 0);      // shift
tex.rotation = Math.PI / 4;  // rotate
tex.colorSpace = THREE.SRGBColorSpace; // رنگ درست
```

### Color Space مهم!

- `SRGBColorSpace` برای color textures (diffuse، emissive)
- `LinearSRGBColorSpace` یا no colorSpace برای data textures (normal، roughness)

## کد مهم

### CanvasTexture — procedural بدون فایل

```ts
const canvas = document.createElement("canvas");
canvas.width = canvas.height = 256;
const ctx = canvas.getContext("2d");
// draw...
const tex = new THREE.CanvasTexture(canvas);
```

### UV test texture

grid + labels برای دیدن mapping — در debugging بسیار مفید.

## اشتباهات رایج

- ❌ texture بدون `colorSpace = SRGBColorSpace` → رنگ‌های washed out.
- ❌ repeat بدون `wrapS/T = RepeatWrapping` → فقط یک tile دیده می‌شود.
- ❌ استفاده از JPG برای normal/roughness maps → compression artifacts.
- ❌ texture resolution خیلی بالا برای mobile → memory waste.

## Design Notes

- Seamless textures برای tiling — checkerboard ساده‌ترین تست است.
- Noise texture برای roughness variation → realistic surfaces.
- UV test grid برای checking unwrap quality در Blender.

## جمع‌بندی

- UV = per-vertex texture coordinate.
- RepeatWrapping + repeat.set برای tiling.
- CanvasTexture برای procedural بدون asset files.

## جلسهٔ بعد

جلسهٔ ۲۱ — Color Management و Tone Mapping.

## لینک‌ها

- جلسهٔ ۴۶ — texture atlasing و baking (فاز ۴)
- جلسهٔ ۵۱ — UV unwrapping در Blender
