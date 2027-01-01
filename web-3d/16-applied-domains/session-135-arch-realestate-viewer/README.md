# جلسهٔ ۱۳۵ — Architecture & Real Estate Viewer

## اهداف

- Floor plan → 3D walkthrough.
- Property listing integration.
- Room detection و measurement tools.
- Filtering و sorting properties.

## پیش‌نیاز

جلسهٔ ۱۳۴ (3d-data-viz)

## مدت

۱ ساعت

## تئوری

### چرا 3D برای Real Estate؟

خریدار می‌خواهد "داخل" ملک را ببیند — نه فقط عکس. 3D walkthrough = حس فضا.

### Floor Plan → 3D

```ts
// هر room = یک box
const boxes = floorPlanTo3D(floorPlan);
// → InstancedMesh یا individual meshes
```

### Room Detection

```ts
// Click روی floor plan → کدام room؟
const room = roomAtPosition(floorPlan, clickX, clickZ);
// → highlight room, show details
```

### Property Data

```ts
interface Property {
  title: string; address: string; price: number;
  bedrooms: number; bathrooms: number; area: number;
  floorPlans: FloorPlan[]; images: string[];
}
```

### Filtering

```ts
const filtered = filterProperties(properties, {
  minPrice: 200000, maxPrice: 500000,
  minBeds: 2, minArea: 80, query: 'downtown'
});
```

## کد مهم

```ts
// Floor plan → 3D
const boxes = floorPlanTo3D(plan);

// Room detection
const room = roomAtPosition(plan, x, z);

// Property card
const html = propertyCardHTML(property);

// Filter
const results = filterProperties(properties, filters);
```

## اشتباهات رایج

- ❌ Floor plan scale اشتباه → rooms خیلی بزرگ/کوچک.
- ❌ No room labels → user گیج می‌شود.
- ❌ Heavy 3D model → slow load.
- ❌ No 2D fallback → mobile users.
- ❌ No measurement tool → incomplete.

## Design Notes

- Scale = واقعی (meters).
- Labels = essential.
- Performance = instancing.
- Mobile = 2D floor plan.
- VR = optional enhancement.

## جمع‌بندی

- Floor plan = rooms as boxes.
- Room detection = position → room.
- Property = listing + plans.
- Filter = price/beds/area/query.
- Measure = distance tool.

## جلسهٔ بعد

جلسهٔ ۱۳۶ — WebXR (VR/AR).

## لینک‌ها

- جلسهٔ ۱۳۴ — 3d-data-viz
- جلسهٔ ۱۳۶ — webxr-vr-ar
- جلسهٔ ۱۳۵ — این جلسه
