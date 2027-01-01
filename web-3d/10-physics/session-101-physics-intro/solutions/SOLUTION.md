# راه‌حل تمرین‌های جلسهٔ ۱۰۱

## ۱. Vector math

```ts
const add = (a: Vec3, b: Vec3) => vec3(a.x + b.x, a.y + b.y, a.z + b.z);
const dot = (a: Vec3, b: Vec3) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a: Vec3, b: Vec3) => vec3(
  a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x
);
```

## ۲. Basic body

```ts
interface RigidBody {
  position: Vec3; velocity: Vec3; mass: number; inverseMass: number;
}
```

## ۳. Force/impulse

```ts
function applyForce(body: RigidBody, force: Vec3) {
  body.forces = add(body.forces, force);
}
function applyImpulse(body: RigidBody, impulse: Vec3) {
  body.velocity = add(body.velocity, scale(impulse, body.inverseMass));
}
```

## ۴. Gravity

```ts
const GRAVITY = vec3(0, -9.81, 0);
const gravityForce = scale(GRAVITY, body.mass);
const totalForce = add(body.forces, gravityForce);
```

## ۵. Integration

```ts
function stepBody(body: RigidBody, dt: number) {
  const accel = scale(totalForce, body.inverseMass);
  body.velocity = add(body.velocity, scale(accel, dt));
  body.position = add(body.position, scale(body.velocity, dt));
  body.forces = vec3();
}
```

## ۶. Sleep system

```ts
class SleepSystem {
  private asleep = new Set<string>();
  update(body: RigidBody) {
    const ke = kineticEnergy(body);
    if (ke < 0.01) this.asleep.add(body.id);
  }
  isAsleep(id: string) { return this.asleep.has(id); }
}
```

## ۷. Multi-body

```ts
function physicsStep(bodies: RigidBody[], dt: number) {
  for (const body of bodies) stepBody(body, dt);
  // collision detection here
}
```

## ۸. Performance

```ts
// Fixed timestep: dt = 1/60
// Sleep bodies with low energy
// Use spatial partitioning for collisions
// Profile with Chrome DevTools
```
