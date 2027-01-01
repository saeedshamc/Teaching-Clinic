# جلسهٔ ۸۴ — R3F Performance Patterns

## اهداف

- جلوگیری از re-render در React.
- refs برای per-frame updates.
- memoization و instancing.
- Canvas optimizations.

## پیش‌نیاز

جلسهٔ ۷۷ (r3f-fundamentals), جلسهٔ ۳۵ (instancing), جلسهٔ ۷۹ (r3f-hooks)

## مدت

۱٫۵ ساعت

## تئوری

### The Core Rule

**هر state update = re-render.** در R3F، per-frame updates باید از refs بروند، نه state.

```tsx
// ❌ BAD: state update every frame
const [pos, setPos] = useState(0);
useFrame((_, delta) => setPos(p => p + delta)); // re-render 60x/sec!

// ✅ GOOD: ref mutation every frame
const ref = useRef<Mesh>(null);
useFrame((_, delta) => {
  if (ref.current) ref.current.position.x += delta; // no re-render
});
```

### useFrame vs useState

| Pattern | Re-renders | Use case |
|---|---|---|
| `useFrame` + ref | 0 | animation, physics |
| `useState` + `useEffect` | every change | UI state |
| `useFrame` + state | every frame | avoid! |

### Memoization

```tsx
// React.memo for heavy components
const HeavyMesh = React.memo(function HeavyMesh({ geometry, material }) {
  return <mesh geometry={geometry} material={material} />;
});

// Custom comparison
const MemoMesh = React.memo(Mesh, (prev, next) => {
  return prev.position === next.position && prev.rotation === next.rotation;
});
```

### Instancing in R3F

```tsx
import { Instances, Instance } from '@react-three/drei';

<Instances limit={1000} geometry={geo} material={mat}>
  {positions.map((p, i) => (
    <Instance key={i} position={p} />
  ))}
</Instances>
```

### Canvas Optimizations

```tsx
<Canvas
  dpr={[1, 2]}           // limit pixel ratio
  frameloop="demand"     // render only when needed
  gl={{ antialias: false, powerPreference: 'high-performance' }}
>
```

### Frame Loop Control

```tsx
// Pause rendering when not needed
const { invalidate, advance } = useThree();

useFrame((state, delta) => {
  // only advance when interacting
  if (isInteracting) {
    advance(delta);
  }
});
```

## کد مهم

```tsx
// Animation with ref (no re-render)
function AnimatedMesh() {
  const meshRef = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5;
    }
  });
  return <mesh ref={meshRef}><boxGeometry /><meshStandardMaterial /></mesh>;
}

// State for UI only
function Scene() {
  const [color, setColor] = useState('#ff0000'); // re-render on change
  return (
    <Canvas>
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color={color} />
      </mesh>
    </Canvas>
  );
}
```

## اشتباهات رایج

- ❌ State per frame → 60 re-renders/sec.
- ❌ Not memoizing heavy components → wasted renders.
- ❌ `frameloop="always"` when idle → wasted GPU.
- ❌ High DPR on mobile → slow.
- ❌ Creating geometry/material in render → GC pressure.

## Design Notes

- Refs = mutable, no re-render.
- State = immutable, triggers render.
- useFrame = render loop, not React lifecycle.
- Memo = skip unchanged props.
- Instances = one draw call for many.

## جمع‌بندی

- Refs for animation, state for UI.
- Memoize heavy components.
- Use `frameloop="demand"` for static scenes.
- Instance for many similar meshes.
- Limit DPR, disable MSAA if needed.

## جلسهٔ بعد

فاز ۷ — جلسهٔ ۸۵ — Animation & Interaction I.

## لینک‌ها

- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۷۹ — r3f-hooks
- جلسهٔ ۳۵ — instancing
- جلسهٔ ۷۳ — gpgpu-particles
