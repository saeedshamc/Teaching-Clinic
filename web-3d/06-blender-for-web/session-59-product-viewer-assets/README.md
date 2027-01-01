# جلسهٔ ۵۹ — Product Viewer Assets

## اهداف

- Product viewer requirements.
- Asset optimization for e-commerce.
- Camera and lighting setup.
- Interactive features.

## پیش‌نیاز

جلسهٔ ۵۷ (export-verify), جلسهٔ ۵۸ (blender-python)

## مدت

۱٫۵ ساعت

## ⚠️ Verification Status

Blender نصب نیست — requirements و code ارائه شده، manual verification لازم.

## تئوری

### Product Viewer Requirements

| Requirement | Typical Value |
|---|---|
| Max polygons | 50,000 |
| Max textures | 4 |
| Max file size | 5 MB |
| UVs | Required |
| PBR materials | Required |
| Animations | Optional |

### Optimization

```python
# Decimate for web
mod = obj.modifiers.new('Decimate', 'DECIMATE')
mod.ratio = 0.5  # Keep 50% of faces

# Atlas textures
# Combine all textures into single 2048x2048
```

### Camera Setup

```ts
const camera = new PerspectiveCamera(35, aspect, 0.1, 100);
camera.position.set(0, 0, 5);
camera.lookAt(0, 0, 0);
```

### Lighting Setup

```ts
// Key light
const key = new DirectionalLight(0xffffff, 2);
key.position.set(5, 5, 5);
key.castShadow = true;

// Fill light
const fill = new DirectionalLight(0xffffff, 0.5);
fill.position.set(-5, 3, 5);

// Rim light
const rim = new DirectionalLight(0xffffff, 1);
rim.position.set(0, 5, -5);
```

### Interactive Features

- **Rotate**: OrbitControls or custom drag
- **Zoom**: Scroll or pinch
- **Reset**: Button to reset view
- **Auto-rotate**: Optional
- **Explode**: Exploded view for parts
- **Color picker**: Material selection
- **Annotations**: Hotspots
- **Comparison**: Side-by-side

## کد مهم

```ts
// Check product against spec
const result = checkProductSpec({
  polygons: 30000,
  textures: 3,
  fileSizeMB: 3,
  hasUV: true,
  hasPBR: true,
  hasAnimation: false,
});
```

## اشتباهات رایج

- ❌ Too many polygons → slow on mobile.
- ❌ Too many textures → memory issues.
- ❌ Missing UVs → broken materials.
- ❌ No environment map → flat lighting.

## Design Notes

- Product viewer = focus on product.
- Clean background — don't distract.
- Good lighting = shows product quality.
- Interactive = engagement.
- Fast load = conversion.

## جمع‌بندی

- Optimize for web — polygons, textures, file size.
- Proper camera and lighting = professional look.
- Interactive features = better UX.
- Test on mobile — most users are mobile.

## جلسهٔ بعد

جلسهٔ ۶۰ — Environment Scene Assets.

## لینک‌ها

- جلسهٔ ۵۷ — gltf-export-verify
- جلسهٔ ۵۸ — blender-python-headless
- جلسهٔ ۵۳ — lighting-baking
- جلسهٔ ۵۲ — pbr-materials-blender
