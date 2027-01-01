# راه‌حل تمرین‌های جلسهٔ ۱۳۴

## ۱. Lat/lon conversion

```ts
latLonToVec3(0, 0, 1) // → {x: -1, y: 0, z: 0} یا مشابه — روی sphere
Math.sqrt(v.x**2 + v.y**2 + v.z**2) === 1
```

## ۲. Bar chart

```ts
const bars = barChartTo3D([
  {label:'A',value:10}, {label:'B',value:50}, {label:'C',value:100}
], 10);
bars[0].height === 1; bars[1].height === 5; bars[2].height === 10;
```

## ۳. Scatter plot

```ts
const points = scatterTo3D([
  {id:'1',value:10}, {id:'2',value:20}, ...
], {x:10,y:10,z:10});
// y position proportional به value
```

## ۴. Network layout

```ts
const nodes = [{id:'a',label:'A',value:10}, {id:'b',label:'B',value:20}, {id:'c',label:'C',value:15}, {id:'d',label:'D',value:25}];
layoutNetwork(nodes, []).nodes // → 4 nodes در circle
```

## ۵. Heatmap

```ts
heatmapTo3D([[1,2,3],[4,5,6],[7,8,9]]) // → 9 cells
```

## ۶. Choropleth

```ts
choroplethColor(0, 0, 100) // → rgb(0, 50, 255) — blue
choroplethColor(100, 0, 100) // → rgb(255, 50, 0) — red
```

## ۷. Globe visualization

```ts
const cities = [
  {name:'Tokyo', lat:35.68, lon:139.69, value:100},
  {name:'NYC', lat:40.71, lon:-74.00, value:80},
];
cities.forEach(c => {
  const pos = latLonToVec3(c.lat, c.lon, globeRadius);
  // create sphere point + label sprite
});
```

## ۸. Interactive chart

```ts
bars.forEach((bar, i) => {
  barMesh.userData.index = i;
  barMesh.addEventListener('click', () => {
    showDetails(data[i]);
  });
});
```
