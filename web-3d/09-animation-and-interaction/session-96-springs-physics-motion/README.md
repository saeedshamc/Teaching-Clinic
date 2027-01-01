# جلسهٔ ۹۶ — Springs & Physics Motion

## اهداف

- Spring physics برای animations.
- Damped harmonic oscillator.
- Stiffness/damping/mass parameters.
- Drag physics و momentum.

## پیش‌نیاز

جلسهٔ ۹۵ (camera-path-animation), جلسهٔ ۹۲ (morph-targets), جلسهٔ ۱۲ (interpolation-easing)

## مدت

۱٫۵ ساعت

## تئوری

### چرا Springs؟

Spring animations طبیعی‌تر از easing functions هستند — object مثل یک spring واقعی حرکت می‌کند: overshoot، bounce، و settle. این "alive" می‌دهد.

### damped?spring?

```ts
// Spring physics: F = -kx - cv
// k = stiffness, c = damping, m = mass

const springForce = -stiffness * displacement;
const dampingForce = -damping * velocity;
const acceleration = (springForce + dampingForce) / mass;

velocity += acceleration * dt;
position += velocity * dt;
```

### پارامترها

| Parameter | Effect | Low | High |
|---|---|---|---|
| stiffness | Speed | Slow, floaty | Fast, stiff |
| damping | Energy loss | Bouncy, oscillating | Smooth, no bounce |
| mass | Inertia | Light, responsive | Heavy, sluggish |

### Presets

```ts
const SPRINGS = {
  snappy: { stiffness: 400, damping: 30, mass: 1 },
  smooth: { stiffness: 100, damping: 20, mass: 1 },
  bouncy: { stiffness: 200, damping: 10, mass: 1 },
  stiff: { stiffness: 1000, damping: 50, mass: 1 },
  gentle: { stiffness: 50, damping: 15, mass: 1 },
};
```

### Usage در R3F

```tsx
function SpringMesh() {
  const meshRef = useRef<Mesh>(null);
  const spring = useRef(new VectorSpring(SPRING_PRESETS.smooth, 3));
  const [target, setTarget] = useState([0, 0, 0]);

  useEffect(() => {
    spring.current.set(target);
  }, [target]);

  useFrame((_, delta) => {
    const pos = spring.current.update(delta);
    if (meshRef.current) {
      meshRef.current.position.set(...pos);
    }
  });

  return (
    <mesh ref={meshRef} onClick={() => setTarget([Math.random() * 4 - 2, 0, 0])}>
      <boxGeometry />
      <meshStandardMaterial />
    </mesh>
  );
}
```

### Drag Physics

```tsx
function DraggableObject() {
  const dragSpring = useRef(new DragSpring(SPRING_PRESETS.smooth));
  const [dragging, setDragging] = useState(false);

  const onPointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (dragging) {
      dragSpring.current.setTarget(e.point.x, e.point.y, e.point.z);
    }
  };

  useFrame((_, delta) => {
    const pos = dragSpring.current.update(delta);
    meshRef.current?.position.set(...pos);
  });

  return (
    <mesh
      ref={meshRef}
      onPointerDown={() => setDragging(true)}
      onPointerUp={() => setDragging(false)}
      onPointerMove={onPointerMove}
    >
      <boxGeometry />
      <meshStandardMaterial />
    </mesh>
  );
}
```

### Momentum & Impulse

```ts
// Apply impulse to spring
function applyImpulse(spring: SpringState, impulse: number) {
  spring.velocity += impulse;
}

// In R3F
useFrame((_, delta) => {
  if (impulse.current !== 0) {
    spring.current.velocity += impulse.current;
    impulse.current = 0;
  }
});
```

### Damping Ratio

```ts
// ζ = c / (2√(km))
// ζ < 1: underdamped (bouncy)
// ζ = 1: critically damped (fastest settle)
// ζ > 1: overdamped (slow, no bounce)

function dampingRatio(config: SpringConfig): number {
  return config.damping / (2 * Math.sqrt(config.stiffness * config.mass));
}
```

## کد مهم

```ts
// Complete spring system
class Spring {
  private state: { value: number; velocity: number; target: number };
  private config: SpringConfig;

  constructor(config: SpringConfig, initial = 0) {
    this.config = config;
    this.state = { value: initial, velocity: 0, target: initial };
  }

  set(target: number) { this.state.target = target; }

  update(dt: number): number {
    const displacement = this.state.value - this.state.target;
    const springForce = -this.config.stiffness * displacement;
    const dampingForce = -this.config.damping * this.state.velocity;
    const acceleration = (springForce + dampingForce) / this.config.mass;

    this.state.velocity += acceleration * dt;
    this.state.value += this.state.velocity * dt;
    return this.state.value;
  }

  get value() { return this.state.value; }
  get velocity() { return this.state.velocity; }
  get settled() {
    return Math.abs(this.state.value - this.state.target) < 0.001 &&
           Math.abs(this.state.velocity) < 0.001;
  }
}

// Usage
const spring = new Spring(SPRING_PRESETS.smooth);
spring.set(5);
useFrame((_, delta) => {
  meshRef.current.position.x = spring.update(delta);
});
```

## اشتباهات رایج

- ❌ dt too large → instability (use fixed timestep).
- ❌ Stiffness too high → jitter.
- ❌ Not settling check → wasted computation.
- ❌ Using spring for everything → overkill for simple animations.
- ❌ Forgetting to clamp dt → physics explosion.

## Design Notes

- Spring = natural motion.
- Stiffness = responsiveness.
- Damping = bounce control.
- Mass = weight feel.
- Impulse = momentum.

## جمع‌بندی

- Spring = damped harmonic oscillator.
- Stiffness/damping/mass = tuning.
- Presets = common feels.
- VectorSpring = multi-dimensional.
- DragSpring = pointer following.

## جلسهٔ بعد

جلسهٔ ۹۷ — Pointer & Touch Interaction.

## لینک‌ها

- جلسهٔ ۹۵ — camera-path-animation
- جلسهٔ ۹۲ — morph-targets
- جلسهٔ ۱۲ — interpolation-easing
- جلسهٔ ۸۸ — r3f-events-interaction
