# جلسهٔ ۳۶ — LOD (Level of Detail)

## اهداف

- `THREE.LOD` را بفهمید — distance-based quality.
- LOD levels را برای complex objects بسازید.
- Billboard LOD برای far objects.
- HLOD برای grouped objects.

## پیش‌نیاز

جلسهٔ ۳۵ (instancing), جلسهٔ ۱۴ (performance)

## مدت

۱٫۵ ساعت

## تئوری

### LOD — چرا؟

Object دور = detail غیرقابل مشاهده = waste. LOD objectهای دور را با geometry ساده‌تر render می‌کند.

```
THREE.LOD
├── Level 0: High detail (0-50 units)
├── Level 1: Medium detail (50-100 units)
├── Level 2: Low detail (100-200 units)
└── Level 3: Billboard/sprite (200+ units)
```

### LOD Levels

| Distance | Detail | Use Case |
|---|---|---|
| 0–50 | Full geometry | Hero objects, close-up |
| 50–100 | Reduced segments | Mid-range |
| 100–200 | Low poly | Background |
| 200+ | Billboard/sprite | Very far |

### Billboard LOD

در فاصلهٔ دور، 3D object را با 2D sprite (image) جایگزین کنید — همیشه به camera نگاه می‌کند.

### HLOD — Hierarchical LOD

برای groups of objects — کل cluster را در distance با یک simplified mesh جایگزین کنید.

## کد مهم

```ts
const lod = new THREE.LOD();
lod.addLevel(highDetailMesh, 0);
lod.addLevel(mediumDetailMesh, 50);
lod.addLevel(lowDetailMesh, 100);
lod.addLevel(billboardSprite, 200);
scene.add(lod);
```

## اشتباهات رایج

- ❌ LOD distances را بدون تست تنظیم نکنید — popping visible.
- ❌ geometry levels را خیلی متفاوت نکنید — visible pop.
- ❌ برای همه objects LOD نکنید — overhead برای simple objects.
- ❌ LOD را برای instanced objects فراموش نکنید — می‌تواند combine شود.

## Design Notes

- LOD برای open worlds، large scenes — هر جا objects زیاد.
- برای single hero object — معمولاً لازم نیست.
- Billboard برای trees، buildings در distance.

## جمع‌بندی

- LOD = distance-based quality reduction.
- THREE.LOD handles switching automatically.
- Billboard برای very far objects.

## جلسهٔ بعد

جلسهٔ ۳۷ — Particles و Points.

## لینک‌ها

- جلسهٔ ۳۵ — instancing
- جلسهٔ ۳۷ — particles
- جلسهٔ ۱۴ — performance optimization
