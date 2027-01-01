# جلسهٔ ۱۴۸ — Capstone: 3D Data Visualization Dashboard

## اهداف

- Complete 3D data viz dashboard.
- Bar, line, pie, scatter charts در 3D.
- Globe visualization برای geo data.
- Date range filtering.
- Data aggregation.
- KPI metrics با trends.

## پیش‌نیاز

جلسهٔ ۱۴۷ (capstone-product-configurator)

## مدت

۲ ساعت

## تئوری

### Dashboard Architecture

| Layer | Content |
|---|---|
| Data | Datasets, metrics, labels |
| Processing | Filter, aggregate, normalize |
| 3D Scene | Charts, globe, particles |
| UI Overlay | HTML controls, legends |

### Chart Types

```ts
// Bar: extruded boxes
createBarChart(dataset) → bars with heights

// Line: tube geometry or line
createLinePath(dataset) → SVG path → TubeGeometry

// Pie: cylinder segments
createPieSegments(dataset) → angle ranges

// Scatter: points with depth
createScatterPoints(xValues, dataset) → 3D positions
```

### Globe Visualization

```ts
// lat/lng → 3D sphere position
createGlobePoints(locations) → {x, y, z, value}
```

### Data Processing

```ts
// Filter by date
filterByDateRange(dataset, labels, '2024-01', '2024-12')

// Aggregate into buckets
aggregateDataset(dataset, bucketSize=7) // weekly

// KPI deltas
calculateDelta(current, previous) → {value, trend}
```

## کد مهم

```ts
const chart = createBarChart(dataset, 10);
chart.bars.forEach(bar => {
  const mesh = new Mesh(
    new BoxGeometry(1, bar.height, 1),
    new MeshStandardMaterial({ color: bar.color })
  );
  mesh.position.set(bar.x, bar.height / 2, 0);
  scene.add(mesh);
});
```

## اشتباهات رایج

- ❌ No normalization → charts overlap.
- ❌ Too many bars → cluttered.
- ❌ No tooltips → no context.
- ❌ Static data → boring.
- ❌ No legend → confusing.

## Design Notes

- 3D adds depth for complex data.
- Globe = geographic context.
- Colors = consistent encoding.
- Interactivity = exploration.
- Performance = smooth animations.

## جمع‌بندی

- Dashboard = data + 3D + UI.
- Charts = bar, line, pie, scatter.
- Globe = lat/lng → sphere.
- Filtering = date ranges.
- Aggregation = buckets.
- Metrics = KPIs with trends.

## جلسهٔ بعد

جلسهٔ ۱۴۹ — Capstone: WebXR Game Experience.

## لینک‌ها

- جلسهٔ ۱۴۷ — capstone-product-configurator
- جلسهٔ ۱۴۹ — capstone-webxr-game
- جلسهٔ ۱۴۸ — این جلسه
