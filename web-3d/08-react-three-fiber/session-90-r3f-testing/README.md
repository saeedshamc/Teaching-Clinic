# جلسهٔ ۹۰ — R3F Testing

## اهداف

- تست unit برای 3D components.
- Mock کردن Three.js objects.
- Frame-based animation testing.
- Integration testing strategies.

## پیش‌نیاز

جلسهٔ ۸۹ (r3f-custom-shaders), جلسهٔ ۸۴ (r3f-performance-patterns)

## مدت

۱٫۵ ساعت

## تئوری

### چالش تست کردن R3F

R3F components به Canvas، WebGL context، و browser APIs وابسته‌اند. در Node.js test environment این‌ها وجود ندارند. راه‌حل: pure logic را از components جدا کنید و آن را تست کنید.

### الگوی استخراج Logic

```tsx
// ❌ Untestable — logic inside component
function Mesh() {
  const [scale, setScale] = useState(1);
  useFrame(() => setScale(s => s + 0.01));
  return <mesh scale={scale}>...</mesh>;
}

// ✅ Testable — pure logic extracted
function meshScaleLogic(current: number, delta: number): number {
  return current + delta * 0.01;
}

// Test it
expect(meshScaleLogic(1, 0.016)).toBeCloseTo(1.00016);
```

### Mock کردن Three.js

```ts
function createMockMesh() {
  return {
    position: { x: 0, y: 0, z: 0 },
    rotation: { x: 0, y: 0, z: 0 },
    scale: { x: 1, y: 1, z: 1 },
    visible: true,
  };
}

// Test transforms
const mesh = createMockMesh();
mesh.position.x = 5;
expect(mesh.position.x).toBe(5);
```

### Frame Simulation

```ts
class FrameSimulator {
  private time = 0;
  private dt = 1 / 60;

  step() {
    this.time += this.dt;
    return this.time;
  }

  getTime() { return this.time; }
}

// Deterministic animation testing
const sim = new FrameSimulator();
for (let i = 0; i < 60; i++) sim.step();
expect(sim.getTime()).toBeCloseTo(1.0); // 1 second
```

### Animation State Machine

```ts
type AnimState = 'idle' | 'hover' | 'active';

function nextState(current: AnimState, event: 'enter' | 'leave' | 'click'): AnimState {
  if (event === 'enter') return 'hover';
  if (event === 'click') return 'active';
  if (event === 'leave') return current === 'active' ? 'active' : 'idle';
  return current;
}

// Test state transitions
expect(nextState('idle', 'enter')).toBe('hover');
expect(nextState('hover', 'click')).toBe('active');
```

### Testing Strategies

| Level | What to test | Tools |
|---|---|---|
| Unit | Pure functions, state machines | Vitest |
| Component | Props → state changes | React Testing Library |
| Integration | Multiple components | @react-three/test-renderer |
| E2E | Visual regression | Playwright |

### @react-three/test-renderer

```tsx
import { create } from '@react-three/test-renderer';

it('renders mesh', async () => {
  const { scene } = await create(<mesh><boxGeometry /></mesh>);
  expect(scene.children).toHaveLength(1);
});
```

## کد مهم

```tsx
// Extracted testable logic
export function meshConfigFromProps(props: { color?: string; scale?: number }) {
  return {
    color: props.color ?? '#ffffff',
    scale: props.scale ?? 1,
  };
}

export function nextAnimState(state: AnimState, event: AnimEvent): AnimState {
  // ... pure function
}

export function scaleForState(state: AnimState, cfg: AnimConfig): number {
  // ... pure function
}

// Component uses them
function InteractiveMesh(props: MeshProps) {
  const config = meshConfigFromProps(props);
  const [state, setState] = useState<AnimState>('idle');
  const scale = scaleForState(state, config);
  
  useFrame((_, delta) => {
    // animate toward target scale
  });
  
  return <mesh scale={scale} onClick={() => setState(nextAnimState(state, 'click'))}>...</mesh>;
}
```

## اشتباهات رایج

- ❌ Testing components directly → requires GL context.
- ❌ Not extracting logic → untestable code.
- ❌ Non-deterministic tests → flaky.
- ❌ Testing implementation details → brittle.
- ❌ No test coverage → regressions.

## Design Notes

- Pure functions = testable.
- State machines = predictable.
- Mocks = isolate dependencies.
- Frame simulation = deterministic time.
- Extraction = separation of concerns.

## جمع‌بندی

- Extract logic from components.
- Test pure functions.
- Mock Three.js objects.
- Simulate frames deterministically.
- Use @react-three/test-renderer for integration.

## جلسهٔ بعد

فاز ۷ — جلسهٔ ۹۱ — Animation Mixer (شروع Animation & Interaction).

## لینک‌ها

- جلسهٔ ۸۹ — r3f-custom-shaders
- جلسهٔ ۸۴ — r3f-performance-patterns
- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۲۱ — color-management
