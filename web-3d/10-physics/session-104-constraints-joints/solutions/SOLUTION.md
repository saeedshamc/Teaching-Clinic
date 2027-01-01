# راه‌حل تمرین‌های جلسهٔ ۱۰۴

## ۱. Distance joint

```ts
const j = createDistanceJoint('d', a, b, vec3(), vec3(), 2, 1, 0);
solver.add(j);
// هر فریم: solver.solvePositions()
```

## ۲. Hinge joint

```ts
const j = createHingeJoint('door', doorBody, frameBody, pivot, vec3(0, 1, 0));
// axis = y → در حول لبه می‌چرخد
```

## ۳. Spring joint

```ts
const j = createSpringJoint('spring', a, b, vec3(), vec3(), 2, 50, 5);
// k=50 سفت، damping=5 نوسان را کم می‌کند
```

## ۴. Fixed joint

```ts
const j = createFixedJoint('weld', a, b, vec3(0.5,0,0), vec3(-0.5,0,0));
// anchorها روی هم — مثل یک body
```

## ۵. iterations

```ts
for (const n of [2, 4, 8]) {
  solver.iterations = n;
  // measure final error after solvePositions
}
// iterations بیشتر → error کمتر ولی کندتر
```

## ۶. Chain

```ts
for (let i = 0; i < 4; i++) {
  solver.add(createDistanceJoint(`link${i}`, bodies[i], bodies[i+1], vec3(), vec3(), 1));
}
// زنجیره — iterations بالا لازم است (۱۰+)
```

## ۷. Swing

```ts
const pivot = staticBody('pivot', vec3(0, 5, 0));
const ball = body('ball', vec3(2, 3, 0));
const j = createDistanceJoint('swing', pivot, ball, vec3(), vec3(), 3, 1, 0.1);
// ball آویزان می‌ماند و می‌چرخد
```

## ۸. Breakable joint

```ts
interface BreakableJoint extends DistanceJoint {
  maxForce: number;
  broken: boolean;
}
// در applyForces: اگر |force| > maxForce → broken = true, enabled = false
```
