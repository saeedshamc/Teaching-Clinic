# جلسهٔ ۶۰ — Environment Scene Assets

## اهداف

- Scene types و requirements.
- Environment maps (HDRI, equirectangular).
- Lighting setups برای scene types.
- Scene optimization.

## پیش‌نیاز

جلسهٔ ۵۹ (product-viewer), جلسهٔ ۳۰ (environment-maps)

## مدت

۱٫۵ ساعت

## ⚠️ Verification Status

Blender نصب نیست — requirements و code ارائه شده، manual verification لازم.

## تئوری

### Scene Types

| Type | Use Case | Max Polygons | Max Draw Calls |
|---|---|---|---|
| Indoor | Rooms, buildings | 100K | 80 |
| Outdoor | Landscapes | 200K | 120 |
| Studio | Product shots | 50K | 50 |
| Nature | Forests, terrain | 300K | 150 |
| Urban | Cities | 250K | 100 |
| Abstract | Art installations | 50K | 30 |

### Environment Maps

```ts
// HDRI for realistic lighting
const hdri = await new RGBELoader().load("studio.hdr");
scene.environment = pmremGenerator.fromEquirectangular(hdri).texture;

// Equirectangular for skybox
const skybox = new Mesh(
  new SphereGeometry(100, 32, 32),
  new MeshBasicMaterial({ map: texture, side: BackSide })
);
```

### Lighting Setups

```ts
// Indoor
const ambient = new AmbientLight(0xffffff, 0.3);
const key = new PointLight(0xffffff, 1, 10);
key.position.set(0, 3, 0);

// Outdoor
const sun = new DirectionalLight(0xffffff, 2);
sun.position.set(5, 10, 5);
const sky = new HemisphereLight(0x87ceeb, 0x8b4513);

// Studio
const key = new SpotLight(0xffffff, 3);
key.position.set(0, 5, 5);
const fill = new SpotLight(0xffffff, 1);
fill.position.set(-5, 3, 0);
const rim = new SpotLight(0xffffff, 2);
rim.position.set(0, 3, -5);
```

### Optimization

- **LOD** for distant objects
- **Merge** static geometry
- **Instancing** for repeated objects
- **Compress** textures (KTX2)
- **Draco** for geometry

## کد مهم

```ts
// Check scene against spec
const result = checkSceneSpec({
  polygons: 50000,
  drawCalls: 40,
  fileSizeMB: 3,
  hasLighting: true,
  hasHDRI: false,
}, "indoor");
```

## اشتباهات رایج

- ❌ Too many draw calls → slow.
- ❌ No environment map → flat lighting.
- ❌ Wrong light types → unrealistic shadows.
- ❌ No fog → objects pop in.

## Design Notes

- Scene type determines requirements.
- HDRI = professional lighting.
- Indoor needs ambient + point lights.
- Outdoor needs sun + hemisphere.
- Studio needs spotlights for control.

## جمع‌بندی

- Scene types have different specs.
- Environment maps = realistic lighting.
- Optimize for draw calls and polygons.
- Mobile needs more aggressive optimization.

## جلسهٔ بعد

جلسهٔ ۶۱ — Texture Painting & Detail.

## لینک‌ها

- جلسهٔ ۵۹ — product-viewer-assets
- جلسهٔ ۳۰ — environment-maps-hdri
- جلسهٔ ۵۱ — uv-unwrapping
- جلسهٔ ۵۲ — pbr-materials-blender
