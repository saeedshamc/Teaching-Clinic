# جلسهٔ ۸۵ — R3F Physics با Rapier

## اهداف

- `@react-three/rapier` برای physics در React.
- RigidBody و Collider components.
- Physics events و collision detection.
- Performance considerations.

## پیش‌نیاز

جلسهٔ ۸۴ (r3f-performance-patterns), جلسهٔ ۷۷ (r3f-fundamentals)

## مدت

۱٫۵ ساعت

## تئوری

### Setup

```bash
npm install @react-three/rapier @dimforge/rapier3d-compat
```

```tsx
import { Physics, RigidBody, CuboidCollider } from '@react-three/rapier';

<Canvas>
  <Physics gravity={[0, -9.81, 0]}>
    {/* static floor */}
    <RigidBody type="fixed" colliders="cuboid">
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[20, 2, 20]} />
        <meshStandardMaterial />
      </mesh>
    </RigidBody>

    {/* dynamic ball */}
    <RigidBody
      colliders="ball"
      position={[0, 5, 0]}
      restitution={0.8}
      friction={0.5}
    >
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="tomato" />
      </mesh>
    </RigidBody>
  </Physics>
</Canvas>
```

### RigidBody Types

| Type | Behavior |
|---|---|
| `dynamic` | Affected by forces, gravity |
| `fixed` | Static, infinite mass |
| `kinematicPosition` | Moved by code, affects dynamics |
| `kinematicVelocity` | Moved by velocity, affects dynamics |

### Colliders

```tsx
// Auto collider from geometry
<RigidBody colliders="ball">...</RigidBody>

// Manual collider
<RigidBody>
  <CuboidCollider args={[1, 1, 1]} position={[0, 0, 0]} />
  <mesh>...</mesh>
</RigidBody>

// Multiple colliders
<RigidBody colliders={false}>
  <CuboidCollider args={[1, 0.5, 1]} position={[0, 0.5, 0]} />
  <CuboidCollider args={[0.5, 0.5, 0.5]} position={[0, 1.5, 0]} />
  <mesh>...</mesh>
</RigidBody>
```

### Physics Events

```tsx
<RigidBody
  onCollisionEnter={(e) => console.log('hit', e.other.rigidBodyObject)}
  onCollisionExit={(e) => console.log('left')}
  onIntersectionEnter={(e) => console.log('intersect')}
>
```

### Apply Forces

```tsx
const api = useRef<RapierRigidBody>(null);

useFrame(() => {
  if (api.current) {
    api.current.applyImpulse({ x: 0, y: 5, z: 0 }, true);
    api.current.applyTorqueImpulse({ x: 0, y: 2, z: 0 }, true);
  }
});
```

### CCD for Fast Objects

```tsx
<RigidBody ccd linearDamping={0.5} angularDamping={0.5}>
```

## کد مهم

```tsx
// Player controller with physics
function Player() {
  const ref = useRef<RapierRigidBody>(null);
  const keys = useRef({});

  useEffect(() => {
    const down = (e) => keys.current[e.code] = true;
    const up = (e) => keys.current[e.code] = false;
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  useFrame(() => {
    if (!ref.current) return;
    const { forward, backward, left, right, jump } = keys.current;
    const force = { x: 0, y: 0, z: 0 };
    if (forward) force.z -= 10;
    if (backward) force.z += 10;
    if (left) force.x -= 10;
    if (right) force.x += 10;
    if (jump) force.y += 20;
    ref.current.applyImpulse(force, true);
  });

  return (
    <RigidBody ref={ref} colliders="ball" position={[0, 2, 0]}>
      <mesh><sphereGeometry args={[0.5, 32, 32]} /><meshStandardMaterial /></mesh>
    </RigidBody>
  );
}
```

## اشتباهات رایج

- ❌ `colliders="hull"` on complex mesh → slow.
- ❌ No CCD on fast objects → tunneling.
- ❌ Too many dynamic bodies → slow.
- ❌ Applying force every frame without damping → jitter.
- ❌ Not using `fixedUpdateLoop` → inconsistent physics.

## Design Notes

- Rapier = Rust physics engine, WASM.
- `colliders` prop = auto-generate from geometry.
- Events = collision callbacks, not per-frame.
- CCD = continuous collision for fast objects.
- Sleeping = auto-optimization for idle bodies.

## جمع‌بندی

- `@react-three/rapier` = declarative physics.
- RigidBody types = dynamic/fixed/kinematic.
- Colliders = shape approximation.
- Events = collision callbacks.
- CCD = prevent tunneling.

## جلسهٔ بعد

جلسهٔ ۸۶ — R3F in Next.js.

## لینک‌ها

- جلسهٔ ۸۴ — r3f-performance-patterns
- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۷۹ — r3f-hooks
