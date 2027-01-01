# راه‌حل تمرین‌های جلسهٔ ۱۰۲

## ۱. Sphere collision

```ts
const dist = length(sub(centerB, centerA));
const minDist = a.radius + b.radius;
if (dist < minDist) {
  const normal = normalize(sub(centerB, centerA));
  return { normal, depth: minDist - dist };
}
```

## ۲. Box collision

```ts
const overlapX = (a.hx + b.hx) - Math.abs(a.x - b.x);
const overlapY = (a.hy + b.hy) - Math.abs(a.y - b.y);
const overlapZ = (a.hz + b.hz) - Math.abs(a.z - b.z);
if (overlapX > 0 && overlapY > 0 && overlapZ > 0) {
  // collision
}
```

## ۳. Sphere-box

```ts
const closest = {
  x: clamp(sphere.x, box.x - box.hx, box.x + box.hx),
  y: clamp(sphere.y, box.y - box.hy, box.y + box.hy),
  z: clamp(sphere.z, box.z - box.hz, box.z + box.hz),
};
const dist = length(sub(sphere, closest));
```

## ۴. Events

```ts
class CollisionTracker {
  private active = new Set<string>();
  update(collisions: Collision[]) {
    // Compare with previous frame
    // Emit enter/stay/exit
  }
}
```

## ۵. Impulse

```ts
const j = -(1 + restitution) * velAlongNormal;
const impulse = scale(normal, j / totalInvMass);
bodyA.velocity = sub(bodyA.velocity, scale(impulse, bodyA.inverseMass));
```

## ۶. Broadphase

```ts
function broadPhase(colliders: Collider[]): [Collider, Collider][] {
  // AABB overlap check
  // Return candidate pairs
}
```

## ۷. Complex colliders

```ts
// Capsule: sphere + cylinder
// Cylinder: circle + height
// Use multiple primitives for complex shapes
```

## ۸. Performance

```ts
// Broadphase reduces pairs
// Narrowphase only on candidates
// Spatial partitioning (grid, BVH)
// Sleep inactive bodies
```
