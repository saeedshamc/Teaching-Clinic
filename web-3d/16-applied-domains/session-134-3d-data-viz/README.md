# جلسهٔ ۱۳۴ — 3D Data Visualization

## اهداف

- Globe با lat/lon data points.
- 3D bar charts و scatter plots.
- Network graphs.
- Heatmaps و choropleths.
- Time series ribbons.

## پیش‌نیاز

جلسهٔ ۱۳۳ (3d-portfolio-landing)

## مدت

۱ ساعت

## تئوری

### چرا 3D Data Viz؟

داده‌های پیچیده (جغرافیایی، شبکه‌ای، چندبعدی) در 3D بهتر فهمیده می‌شوند — globe برای، network graph برای روابط.

### Globe

```ts
// lat/lon → 3D position
const pos = latLonToVec3(lat, lon, radius);
// → sphere geometry + points
```

### Bar Chart 3D

```ts
// هر bar = box با height proportional به value
const bars = barChartTo3D(data, maxHeight);
// → InstancedMesh برای performance
```

### Scatter Plot

```ts
// points → 3D positions با value → height
const points = scatterTo3D(data, bounds);
// → Points یا InstancedMesh
```

### Network Graph

```ts
// nodes → positions, edges → lines
const { nodes, edges } = layoutNetwork(nodes, edges);
// → force-directed یا circular layout
```

### Heatmap

```ts
// 2D grid → 3D cells با height = value
const cells = heatmapTo3D(grid, cellSize);
// → InstancedMesh boxes
```

## کد مهم

```ts
// Globe
const v = latLonToVec3(35.6892, 139.6917, 10); // Tokyo

// Bar chart
const bars = barChartTo3D([{label:'A',value:50}, {label:'B',value:100}], 10);

// Scatter
const points = scatterTo3D(data, {x:10,y:10,z:10});

// Network
const layout = layoutNetwork(nodes, edges);
```

## اشتباهات رایج

- ❌ D3 + Three.js بدون integration → دو render.
- ❌ Too many points → performance.
- ❌ No color scale → meaningless.
- ❌ Static layout → boring.
- ❌ No interaction → can't explore.

## Design Notes

- Data > decoration.
- Color = meaning.
- Interaction = exploration.
- Performance = instancing.
- Accessibility = text alternatives.

## جمع‌بندی

- Globe = lat/lon → sphere.
- Bars = value → height.
- Scatter = multi-dim → 3D.
- Network = nodes + edges.
- Heatmap = grid → 3D cells.

## جلسهٔ بعد

جلسهٔ ۱۳۵ — Architecture & Real Estate.

## لینک‌ها

- جلسهٔ ۱۳۳ — 3d-portfolio-landing
- جلسهٔ ۱۳۵ — arch-realestate-viewer
- جلسهٔ ۱۳۴ — این جلسه
