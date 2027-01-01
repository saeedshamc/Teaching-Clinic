# راه‌حل تمرین‌های جلسهٔ ۹۵

## ۱. Catmull-Rom

```ts
function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + 
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + 
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
```

## ۲. Keyframes

```ts
const path = [
  { position: [0, 2, 10], lookAt: [0, 0, 0], time: 0 },
  { position: [5, 3, 5], lookAt: [0, 1, 0], time: 0.5 },
  { position: [0, 2, 10], lookAt: [0, 0, 0], time: 1 },
];
```

## ۳. Camera path

```ts
function updateCamera(t: number) {
  const cam = interpolateCamera(path, t);
  camera.position.set(...cam.position);
  camera.lookAt(...cam.lookAt);
}
```

## ۴. Look-at matrix

```ts
function lookAtMatrix(eye, target, up = [0, 1, 0]) {
  const forward = normalize(subtract(target, eye));
  const right = normalize(cross(forward, up));
  const up2 = cross(right, forward);
  return { forward, right, up: up2 };
}
```

## ۵. Dolly zoom

```ts
function dollyZoom(distance, fov, subjectDistance) {
  const constant = subjectDistance * Math.tan((fov * Math.PI / 180) / 2);
  return { distance, fov: 2 * Math.atan(constant / distance) * (180 / Math.PI) };
}
```

## ۶. Camera shake

```ts
function shake(base, time, intensity, frequency) {
  return [
    base[0] + Math.sin(time * frequency) * intensity,
    base[1] + Math.sin(time * frequency * 1.3 + 1) * intensity,
    base[2] + Math.sin(time * frequency * 1.7 + 2) * intensity,
  ];
}
```

## ۷. Orbit

```ts
function orbit(target, radius, angle, height) {
  return {
    position: [
      target[0] + Math.cos(angle) * radius,
      target[1] + height,
      target[2] + Math.sin(angle) * radius,
    ],
    lookAt: target,
  };
}
```

## ۸. Complex path

```ts
// Multiple segments with different easings
// Blend between paths
// Add camera shake for realism
```
