# راه‌حل تمرین‌های جلسهٔ ۱۰۵

## ۱. Spring button

```ts
const s = createSpring(1, 300, 20);
// hover: s.target = 1.1; leave: s.target = 1;
// هر فریم: stepSpring(s, dt); mesh.scale.setScalar(s.value);
```

## ۲. Fake drop

```ts
const confetti = { pos: v2(0,0), vel: v2(rand(-50,50), -200), bounce: 0.4, floorY: 500 };
stepFakeBody(confetti, dt);
```

## ۳. Squash on land

```ts
// collision detection → applySquash(sq, impactForce)
// stepSquash هر فریم → scaleY/scaleX
mesh.scale.set(sq.scaleX, sq.scaleY, 1);
```

## ۴. Camera lag

```ts
const follower = { pos: v2(0,0), target: mousePos, lerpFactor: 0.08 };
stepLagFollower(follower, dt);
camera.position.x = follower.pos.x;
```

## ۵. Verlet rope

```ts
const rope = Array.from({length: 10}, (_, i) =>
  createVerletPoint(i * 10, 0));
rope[0].pinned = true;
// mouse drag → rope[last].pos = mouse
// هر فریم: stepVerletPoint(g) + verletChain(rope, 10, 3)
```

## ۶. Chain swing

```ts
// rope را از ceiling pin کنید
// initial velocity بهsegmented اول بدهید
// chain swing می‌کند
```

## ۷. Cloth flag

```ts
// grid 10x10 verlet points
// top row pinned
// wind force = sin(time) * strength
// solve distances horizontally + vertically
```

## ۸. Comparison

| روش | Feel | Use case |
|---|---|---|
| lerp | smooth, no overshoot | simple UI |
| spring | bouncy, responsive | buttons, camera |
| fake physics | realistic-lite | confetti, rope |
| engine | accurate | gameplay |
```
