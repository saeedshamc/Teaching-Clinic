# راه‌حل تمرین‌های جلسهٔ ۱۴۸

## ۱. Bar chart

```ts
const { bars, max } = createBarChart(sales, 10);
bars.length === 5; // 5 values
bars[0].height > 0; // scaled
max === 30; // max value
```

## ۲. Line path

```ts
const { path, points } = createLinePath(sales, 10, 5);
path.startsWith('M'); // SVG path
path.includes('L'); // line segments
points.length === 5;
```

## ۳. Pie segments

```ts
const { segments, total } = createPieSegments(sales, 3);
total === 100;
segments.reduce((a, s) => a + s.angle, 0) === Math.PI * 2;
```

## ۴. Globe points

```ts
const points = createGlobePoints([
  { lat: 0, lng: 0, value: 10 },
  { lat: 90, lng: 0, value: 5 },
], 5);
points[0] = { x: -5, y: 0, z: 0, value: 10 }; // equator, prime meridian
points[1] = { x: 0, y: 5, z: 0, value: 5 }; // north pole
```

## ۵. Date filtering

```ts
const filtered = filterByDateRange(sales, labels, '2024-02', '2024-04');
filtered.values.length === 3; // Feb, Mar, Apr
```

## ۶. Aggregation

```ts
const agg = aggregateDataset(sales, 2);
// [10,25]→17.5, [15,30]→22.5, [20]→20
agg.values.length === 3;
```

## ۷. Full dashboard

```tsx
function Dashboard({ config }) {
  const [filtered, setFiltered] = useState(config.datasets);
  
  return (
    <div className="dashboard">
      <MetricsRow metrics={config.metrics} />
      <FilterPanel onFilter={setFiltered} />
      <div className="charts">
        {filtered.map(ds => (
          <Chart3D key={ds.id} dataset={ds} type={config.chartType} />
        ))}
      </div>
    </div>
  );
}
```

## ۸. Globe visualization

```ts
const points = createGlobePoints(locations, 5);
points.forEach(p => {
  const sphere = new Mesh(
    new SphereGeometry(0.1 + p.value * 0.01, 8, 8),
    new MeshBasicMaterial({ color: getColor(p.value) })
  );
  sphere.position.set(p.x, p.y, p.z);
  sphere.userData.value = p.value;
  globe.add(sphere);
});
```
