# جلسهٔ ۱۰۲ — Colliders & Events

## اهداف

- Collider shapes (sphere, box, capsule).
- Collision detection algorithms.
- Collision events (enter/stay/exit).
- Impulse resolution.

## پیش‌نیاز

جلسهٔ ۱۰۱ (physics-intro), جلسهٔ ۸۵ (r3f-physics-rapier)

## مدت

۱٫۵ ساعت

## تئوری

### Collider Types

| Type | Shape | Use Case |
|---|---|---|
| sphere | Ball | Balls, particles |
| box | AABB | Crates, walls |
| capsule | Capsule | Characters |
| cylinder | Cylinder | Barrels, pillars |
| mesh | Triangle mesh | Complex shapes (expensive) |

### Sphere-Sphere Collision

```ts
function collideSpheres(a: SphereCollider, b: SphereCollider, posA: Vec3, posB: Vec3) {
  const centerA = add(posA, a.offset);
  const centerB = add(posB, b.offset);
  const dist = length(sub(centerB, centerA));
  const minDist = a.size.x + b.size.x; // radius sum

  if (dist >= minDist) return null;

  const normal = normalize(sub(centerB, centerA));
  const depth = minDist - dist;
  const point = add(centerA, scale(normal, a.size.x));

  return { point, normal, depth, impulse: scale(normal, depth) };
}
```

### Sphere-Box Collision

```ts
function collideSphereBox(sphere: SphereCollider, box: BoxCollider, posSphere: Vec3, posBox: Vec3) {
  const sphereCenter = add(posSphere, sphere.offset);
  const boxCenter = add(posBox, box.offset);

  // Find closest point on box to sphere center
  const closest = {
    x: clamp(sphereCenter.x, boxCenter.x - box.size.x, boxCenter.x + box.size.x),
    y: clamp(sphereCenter.y, boxCenter.y - box.size.y, boxCenter.y + box.size.y),
    z: clamp(sphereCenter.z, boxCenter.z - box.size.z, boxCenter.z + box.size.z),
  };

  const dist = length(sub(sphereCenter, closest));
  if (dist > sphere.size.x) return null;

  const normal = normalize(sub(sphereCenter, closest));
  const depth = sphere.size.x - dist;
  return { point: closest, normal, depth };
}
```

### Box-Box Collision (AABB)

```ts
function collideBoxes(a: BoxCollider, b: BoxCollider, posA: Vec3, posB: Vec3) {
  const centerA = add(posA, a.offset);
  const centerB = add(posB, b.offset);

  const overlapX = (a.size.x + b.size.x) - Math.abs(centerA.x - centerB.x);
  const overlapY = (a.size.y + b.size.y) - Math.abs(centerA.y - centerB.y);
  const overlapZ = (a.size.z + b.size.z) - Math.abs(centerA.z - centerB.z);

  if (overlapX <= 0 || overlapY <= 0 || overlapZ <= 0) return null;

  // Minimum translation vector
  const minOverlap = Math.min(overlapX, overlapY, overlapZ);
  let normal: Vec3;
  if (minOverlap === overlapX) normal = vec3(centerA.x < centerB.x ? -1 : 1, 0, 0);
  else if (minOverlap === overlapY) normal = vec3(0, centerA.y < centerB.y ? -1 : 1, 0);
  else normal = vec3(0, 0, centerA.z < centerB.z ? -1 : 1);

  return { point: midpoint(centerA, centerB), normal, depth: minOverlap };
}
```

### Broadphase vs Narrowphase

```ts
// Broadphase: quick AABB check (cheap)
function aabbOverlap(a: BoxCollider, b: BoxCollider): boolean {
  return Math.abs(a.center.x - b.center.x) < a.size.x + b.size.x &&
         Math.abs(a.center.y - b.center.y) < a.size.y + b.size.y &&
         Math.abs(a.center.z - b.center.z) < a.size.z + b.size.z;
}

// Narrowphase: precise collision (expensive)
function narrowPhase(a: Collider, b: Collider): CollisionResult | null {
  // sphere-sphere, sphere-box, box-box, etc.
}
```

### Collision Events

```ts
class CollisionTracker {
  private active = new Set<string>();
  private events: CollisionEvent[] = [];

  update(collisions: CollisionResult[]) {
    this.events = [];
    const currentPairs = new Set<string>();

    for (const c of collisions) {
      const pair = [c.a, c.b].sort().join(':');
      currentPairs.add(pair);

      if (!this.active.has(pair)) {
        this.events.push({ type: 'enter', ... });
      } else {
        this.events.push({ type: 'stay', ... });
      }
    }

    for (const pair of this.active) {
      if (!currentPairs.has(pair)) {
        this.events.push({ type: 'exit', ... });
      }
    }
    this.active = currentPairs;
  }
}
```

### Impulse Resolution

```ts
function resolveCollision(bodyA: RigidBody, bodyB: RigidBody, collision: CollisionResult) {
  const relVel = sub(bodyB.velocity, bodyA.velocity);
  const velAlongNormal = dot(relVel, collision.normal);

  if (velAlongNormal > 0) return; // separating

  const j = -(1 + restitution) * velAlongNormal;
  const totalInvMass = bodyA.inverseMass + bodyB.inverseMass;
  const impulse = scale(collision.normal, j / totalInvMass);

  bodyA.velocity = sub(bodyA.velocity, scale(impulse, bodyA.inverseMass));
  bodyB.velocity = add(bodyB.velocity, scale(impulse, bodyB.inverseMass));
}
```

## کد مهم

```ts
// Complete collision pipeline
function physicsStep(bodies: RigidBody[], colliders: Collider[], dt: number) {
  // 1. Integrate bodies
  for (const body of bodies) stepBody(body, dt);

  // 2. Broadphase
  const pairs = broadPhase(colliders);

  // 3. Narrowphase
  const collisions = narrowPhase(pairs);

  // 4. Resolve collisions
  for (const c of collisions) {
    resolveCollision(bodies[c.a], bodies[c.b], c);
  }

  // 5. Events
  collisionTracker.update(collisions);
}
```

## اشتباهات رایج

- ❌ No broadphase → O(n²) checks.
- ❌ Not handling edge cases → tunneling.
- ❌ Not tracking events → missed interactions.
- ❌ Wrong normal direction → objects stick.
- ❌ Not resolving penetration → objects overlap.

## Design Notes

- Broadphase = cheap filter.
- Narrowphase = precise check.
- Events = enter/stay/exit.
imPulse = velocity change.
- Normal = separation direction.

## جمع‌بندی

- Colliders = shape approximations.
- Broadphase/narrowphase = performance.
- Events = collision lifecycle.
- Impulse = collision response.
- Normal = separation direction.

## جلسهٔ بعد

جلسهٔ ۱۰۳ — Character Controllers.

## لینک‌ها

- جلسهٔ ۱۰۱ — physics-intro
- جلسهٔ ۸۵ — r3f-physics-rapier
- جلسهٔ ۹۸ — gestures-drag
