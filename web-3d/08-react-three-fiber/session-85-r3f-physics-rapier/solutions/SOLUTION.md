# راه‌حل تمرین‌های جلسهٔ ۸۵

## ۱. Basic physics

```tsx
<Physics gravity={[0, -9.81, 0]}>
  <RigidBody type="fixed" colliders="cuboid">
    <mesh position={[0, -1, 0]}><boxGeometry args={[20, 2, 20]} /><meshStandardMaterial /></mesh>
  </RigidBody>
  <RigidBody colliders="ball" position={[0, 5, 0]} restitution={0.8}>
    <mesh><sphereGeometry args={[0.5, 32, 32]} /><meshStandardMaterial /></mesh>
  </RigidBody>
</Physics>
```

## ۲. RigidBody types

```tsx
<RigidBody type="dynamic">...</RigidBody>   // affected by gravity
<RigidBody type="fixed">...</RigidBody>    // static
<RigidBody type="kinematicPosition">...</RigidBody> // moved by code
```

## ۳. Colliders

```tsx
<RigidBody colliders="ball">...</RigidBody>  // auto
<RigidBody colliders={false}>
  <CuboidCollider args={[1, 1, 1]} />
  <mesh>...</mesh>
</RigidBody>
```

## ۴. Collision events

```tsx
<RigidBody
  onCollisionEnter={(e) => console.log('hit', e.other.rigidBodyObject)}
  onCollisionExit={(e) => console.log('left')}
>
```

## ۵. Player controller

```tsx
const ref = useRef<RapierRigidBody>(null);
useFrame(() => {
  const force = { x: 0, y: 0, z: 0 };
  if (keys.current.KeyW) force.z -= 10;
  if (keys.current.Space) force.y += 20;
  ref.current?.applyImpulse(force, true);
});
```

## ۶. CCD

```tsx
<RigidBody ccd linearDamping={0.5}>
```

## ۷. Joint

```tsx
<Physics>
  <RigidBody ref={body1} colliders="ball" />
  <RigidBody ref={body2} colliders="ball" />
  <RevoluteImpulseJoint body1={body1} body2={body2} />
</Physics>
```

## ۸. Performance

```ts
// Measure with many bodies
// Rapier is fast but has limits
// Use sleeping, CCD only when needed
// Profile with Chrome DevTools
```
