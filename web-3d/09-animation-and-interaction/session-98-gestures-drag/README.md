# جلسهٔ ۹۸ — Gestures & Drag Controls

## اهداف

- Drag controls برای objects.
- OrbitControls advanced (custom constraints).
- Raycast-based dragging روی planes.
- Inertia و momentum.

## پیش‌نیاز

جلسهٔ ۹۷ (pointer-touch-interaction), جلسهٔ ۹۶ (springs-physics-motion), جلسهٔ ۸۸ (r3f-events-interaction)

## مدت

۱٫۵ ساعت

## تئوری

### Drag Types

| Type | Use Case | Implementation |
|---|---|---|
| Drag on plane | Move object on surface | Raycast → plane intersection |
| Drag rotate | Rotate object | Delta → rotation |
| Drag zoom | Camera zoom | Wheel/pinch → radius |
| Orbit | Camera around object | Spherical coords |

### Drag State Machine

```ts
interface DragState {
  active: boolean;
  startX: number; startY: number;
  currentX: number; currentY: number;
  deltaX: number; deltaY: number;
  constraint: 'none' | 'x' | 'y' | 'plane' | 'sphere';
}

function dragStart(s: DragState, x: number, y: number) {
  s.active = true;
  s.startX = x; s.startY = y;
  s.currentX = x; s.currentY = y;
  s.deltaX = 0; s.deltaY = 0;
}

function dragMove(s: DragState, x: number, y: number) {
  if (!s.active) return;
  s.currentX = x; s.currentY = y;
  s.deltaX = x - s.startX;
  s.deltaY = y - s.startY;
}
```

### Constraints

```ts
function applyConstraint(s: DragState) {
  let { deltaX: dx, deltaY: dy } = s;
  switch (s.constraint) {
    case 'x': dy = 0; break;
    case 'y': dx = 0; break;
    case 'sphere': {
      const len = Math.hypot(dx, dy);
      if (len > 100) { dx = (dx / len) * 100; dy = (dy / len) * 100; }
      break;
    }
  }
  return { x: dx, y: dy };
}
```

### Drag Rotate (Arcball)

```ts
function dragRotate(startRot: { x: number; y: number }, state: DragState, sensitivity = 0.005) {
  return {
    x: startRot.x + state.deltaY * sensitivity,
    y: startRot.y + state.deltaX * sensitivity,
  };
}
```

### Inertia/Momentum

```ts
class DragInertia {
  private velocityX = 0;
  private velocityY = 0;
  private damping = 0.95;

  update(x: number, y: number, dt: number) {
    this.velocityX = (x - this.lastX) / dt;
    this.velocityY = (y - this.lastY) / dt;
  }

  applyInertia(dt: number) {
    const dx = this.velocityX * dt;
    const dy = this.velocityY * dt;
    this.velocityX *= this.damping;
    this.velocityY *= this.damping;
    return { x: dx, y: dy };
  }
}
```

### Orbit Controls Custom

```ts
interface OrbitState {
  theta: number;   // azimuth angle
  phi: number;     // polar angle
  radius: number;  // distance from target
  target: Vec3;
}

function orbitPosition(state: OrbitState): Vec3 {
  return {
    x: state.target.x + state.radius * Math.sin(state.phi) * Math.cos(state.theta),
    y: state.target.y + state.radius * Math.cos(state.phi),
    z: state.target.z + state.radius * Math.sin(state.phi) * Math.sin(state.theta),
  };
}
```

## کد مهم

```tsx
// Complete drag system
function DraggableBox() {
  const meshRef = useRef<Mesh>(null);
  const drag = useRef(createDragState());
  const startPos = useRef(new THREE.Vector3());
  const inertia = useRef(new DragInertia());

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    dragStart(drag.current, e.clientX, e.clientY);
    startPos.current.copy(meshRef.current!.position);
    e.stopPropagation();
  };

  const onPointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!drag.current.active) return;
    dragMove(drag.current, e.clientX, e.clientY);
    inertia.current.update(e.clientX, e.clientY, 16);
  };

  const onPointerUp = () => {
    dragEnd(drag.current);
  };

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    if (drag.current.active) {
      const c = applyConstraint(drag.current);
      meshRef.current.position.set(
        startPos.current.x + c.x * 0.01,
        startPos.current.y,
        startPos.current.z + c.y * 0.01
      );
    } else if (inertia.current.isMoving) {
      const move = inertia.current.applyInertia(delta);
      meshRef.current.position.x += move.x * 0.01;
      meshRef.current.position.z += move.y * 0.01;
    }
  });

  return (
    <mesh
      ref={meshRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <boxGeometry />
      <meshStandardMaterial />
    </mesh>
  );
}
```

## اشتباهات رایج

- ❌ Not stopping propagation → drag conflicts.
- ❌ Not applying constraints → object leaves bounds.
- ❌ No inertia → feels dead.
- ❌ Not using raycast → imprecise dragging.
- ❌ Not handling touch → mobile broken.

## Design Notes

- Drag = direct manipulation.
- Constraints = guided interaction.
- Inertia = natural feel.
- Orbit = camera control.
- Raycast = precise targeting.

## جمع‌بندی

- DragState = state machine.
- Constraints = axis/plane/sphere.
- Inertia = momentum.
- Orbit = spherical camera.
- Raycast = plane intersection.

## جلسهٔ بعد

جلسهٔ ۹۹ — Page Transitions.

## لینک‌ها

- جلسهٔ ۹۷ — pointer-touch-interaction
- جلسهٔ ۹۶ — springs-physics-motion
- جلسهٔ ۸۸ — r3f-events-interaction
- جلسهٔ ۲۳ — raycasting-picking
