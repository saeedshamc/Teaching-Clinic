# راه‌حل تمرین‌های جلسهٔ ۱۳۵

## ۱. Room area

```ts
roomArea({ size: { width: 5, depth: 4 }, ... }) === 20;
```

## ۲. Total area

```ts
const plan = { rooms: [
  { size: {width:6,depth:5} }, // 30
  { size: {width:4,depth:4} }, // 16
  { size: {width:2,depth:2} }, // 4
]};
totalArea(plan) === 50;
```

## ۳. Room detection

```ts
roomAtPosition(plan, -2, 0)?.name === 'Living Room';
roomAtPosition(plan, 10, 10) === null;
```

## ۴. Property filter

```ts
filterProperties(properties, { minPrice: 200000, maxPrice: 500000 });
// → properties در range
```

## ۵. Floor plan to 3D

```ts
const boxes = floorPlanTo3D(plan);
// boxes.length === plan.rooms.length
// هر box = { x, z, w, d, h }
```

## ۶. Property sorting

```ts
sortProperties(properties, 'price') // ascending
sortProperties(properties, 'beds') // descending
```

## ۷. Walkthrough camera

```ts
const path = [
  { pos: {x:0,y:1.6,z:0}, target: {x:0,y:1.2,z:-5} }, // entrance
  { pos: {x:-2,y:1.6,z:0}, target: {x:-2,y:1.2,z:0} }, // living
  { pos: {x:3,y:1.6,z:-1}, target: {x:3,y:1.2,z:-1} }, // bedroom
];
// animate camera along path
```

## ۸. Measurement tool

```ts
let points: THREE.Vector3[] = [];
canvas.addEventListener('click', (e) => {
  const point = raycastToPoint(e);
  points.push(point);
  if (points.length === 2) {
    const dist = measureDistance(points[0], points[1]);
    showLabel(`${dist.toFixed(2)}m`);
    points = [];
  }
});
```
