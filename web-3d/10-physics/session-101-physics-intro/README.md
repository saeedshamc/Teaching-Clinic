# جلسهٔ ۱۰۱ — Physics Introduction

## اهداف

- مفاهیم rigid body physics.
- Vector math برای physics.
- Force، impulse، gravity.
- Sleeping و energy.

## پیش‌نیاز

جلسهٔ ۱۰ (vectors-spaces-transforms), جلسهٔ ۱۱ (matrices-quaternions-euler), جلسهٔ ۸۵ (r3f-physics-rapier)

## مدت

۱٫۵ ساعت

## تئوری

### Physics چیست؟

Physics simulation = شبیه‌سازی حرکت اجسام تحت نیروها. در web 3D، physics برای:

- Dropping objects (gravity)
- Collisions (bounce, friction)
- Constraints (joints, ropes)
- Character controllers

### Vector Math

```ts
const add = (a: Vec3, b: Vec3) => vec3(a.x + b.x, a.y + b.y, a.z + b.z);
const dot = (a: Vec3, b: Vec3) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a: Vec3, b: Vec3) => vec3(
  a.y * b.z - a.z * b.y,
  a.z * b.x - a.x * b.z,
  a.x * b.y - a.y * b.x,
);
```

### Rigid Body

```ts
interface RigidBody {
  position: Vec3;
  velocity: Vec3;
  acceleration: Vec3;
  mass: number;
  inverseMass: number;
  restitution: number; // bounciness
  friction: number;
  type: 'dynamic' | 'fixed' | 'kinematic';
}
```

### Newton's Laws

```
F = ma → a = F/m
v = v + a*dt
p = p + v*dt
```

### Integration (Semi-Implicit Euler)

```ts
function stepBody(body: RigidBody, dt: number, gravity: Vec3) {
  if (body.type === 'fixed') return;
  if (body.type === 'kinematic') {
    body.position = add(body.position, scale(body.velocity, dt));
    return;
  }

  const gravityForce = scale(gravity, body.mass * body.gravityScale);
  const totalForce = add(add(body.forces, gravityForce), scale(body.acceleration, body.mass));
  const accel = scale(totalForce, body.inverseMass);

  body.velocity = add(body.velocity, scale(accel, dt));
  body.position = add(body.position, scale(body.velocity, dt));

  body.forces = vec3(); // clear
}
```

### Force vs Impulse

| Type | Effect | Use Case |
|---|---|---|
| Force | Continuous (F=ma) | Gravity, springs |
| Impulse | Instant velocity change | Jumps, collisions |

```ts
applyForce(body, vec3(0, 10, 0));   // continuous
applyImpulse(body, vec3(0, 5, 0));  // instant
```

### Body Types

| Type | Behavior | Use Case |
|---|---|---|
| dynamic | Affected by forces | Balls, crates |
| fixed | Static, infinite mass | Floor, walls |
| kinematic | Moved by code | Platforms, elevators |

### Energy

```ts
function kineticEnergy(body: RigidBody): number {
  return 0.5 * body.mass * dot(body.velocity, body.velocity);
}

function potentialEnergy(body: RigidBody, gravity: Vec3): number {
  return -body.mass * body.gravityScale * dot(gravity, body.position);
}
```

### Sleeping

Bodies sleep when energy < threshold → performance optimization.

```ts
class SleepSystem {
  update(body: RigidBody) {
    const ke = kineticEnergy(body);
    const pe = Math.abs(potentialEnergy(body));
    const total = ke + pe * 0.001;
    if (total < 0.01) {
      this.asleep.add(body.id);
      body.velocity = vec3();
    }
  }
}
```

## کد مهم

```ts
// Complete physics step
function physicsStep(bodies: RigidBody[], dt: number) {
  for (const body of bodies) {
    stepBody(body, dt);
  }
}

// Usage
const bodies = [createRigidBody('ball', 'dynamic', vec3(0, 10, 0))];
for (let i = 0; i < 60; i++) {
  physicsStep(bodies, 1 / 60);
}
```

## اشتباهات رایج

- ❌ dt too large → instability (use fixed timestep 1/60).
- ❌ Not clearing forces → accumulation bug.
- ❌ Infinite mass division → NaN.
- ❌ Not sleeping → wasted computation.
- ❌ Ignoring restitution/friction → unrealistic.

## Design Notes

- Physics = forces + integration.
- Fixed timestep = stability.
- Sleeping = performance.
- Impulse = instant, Force = continuous.
- Energy = sleep detection.

## جمع‌بندی

- RigidBody = position, velocity, mass.
- F=ma → integration.
- Fixed/kinematic/dynamic = body types.
- Sleep = energy threshold.
- Impulse = instant velocity.

## جلسهٔ بعد

جلسهٔ ۱۰۲ — Colliders & Events.

## لینک‌ها

- جلسهٔ ۱۰ — vectors-spaces-transforms
- جلسهٔ ۱۱ — matrices-quaternions-euler
- جلسهٔ ۸۵ — r3f-physics-rapier
