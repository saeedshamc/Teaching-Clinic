# راه‌حل تمرین‌های جلسهٔ ۹۸

## ۱. Drag state

```ts
interface DragState { active: boolean; startX: number; startY: number; deltaX: number; deltaY: number; }
function dragStart(s: DragState, x: number, y: number) { s.active = true; s.startX = x; s.startY = y; s.deltaX = 0; s.deltaY = 0; }
function dragMove(s: DragState, x: number, y: number) { if (!s.active) return; s.deltaX = x - s.startX; s.deltaY = y - s.startY; }
```

## ۲. Constraints

```ts
function applyConstraint(s: DragState) {
  let { deltaX: dx, deltaY: dy } = s;
  if (s.constraint === 'x') dy = 0;
  if (s.constraint === 'y') dx = 0;
  return { x: dx, y: dy };
}
```

## ۳. Drag rotate

```ts
function dragRotate(startRot: { x: number; y: number }, state: DragState, sensitivity = 0.005) {
  return { x: startRot.x + state.deltaY * sensitivity, y: startRot.y + state.deltaX * sensitivity };
}
```

## ۴. Orbit

```ts
interface OrbitState { theta: number; phi: number; radius: number; target: Vec3; }
function orbitPosition(s: OrbitState): Vec3 {
  return {
    x: s.target.x + s.radius * Math.sin(s.phi) * Math.cos(s.theta),
    y: s.target.y + s.radius * Math.cos(s.phi),
    z: s.target.z + s.radius * Math.sin(s.phi) * Math.sin(s.theta),
  };
}
```

## ۵. Inertia

```ts
class DragInertia {
  private vx = 0; private vy = 0; private damping = 0.95;
  update(x: number, y: number, dt: number) { /* compute velocity */ }
  applyInertia(dt: number) {
    const dx = this.vx * dt; const dy = this.vy * dt;
    this.vx *= this.damping; this.vy *= this.damping;
    return { x: dx, y: dy };
  }
}
```

## ۶. Raycast drag

```ts
// Use raycaster.intersectPlane(plane, intersection)
// Then offset object from intersection point
```

## ۷. Complex constraints

```ts
// Clamp to bounds
// Multi-axis constraints
// Surface constraints
```

## ۸. Performance

```ts
// Use refs for drag state
// Throttle pointer events
// Minimize raycast calls
```
