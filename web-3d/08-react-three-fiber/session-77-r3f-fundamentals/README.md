# جلسهٔ ۷۷ — R3F Fundamentals

## اهداف

- React Three Fiber — declarative 3D در React.
- Canvas component و configuration.
- JSX components برای Three.js objects.
- Render loop با useFrame.
- R3F vs vanilla Three.js.

## پیش‌نیاز

جلسهٔ ۱۳ (scene-camera-renderer), جلسهٔ ۱۴ (animation-loop)

## مدت

۱٫۵ ساعت

## تئوری

### R3F Basics

```tsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

export function Scene() {
  return (
    <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <mesh rotation={[0.5, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="hotpink" />
      </mesh>
      <OrbitControls />
    </Canvas>
  );
}
```

### Canvas Props

```tsx
<Canvas
  camera={{ position: [5, 5, 5], fov: 50 }}
  gl={{ antialias: true, alpha: false }}
  shadows
  dpr={[1, 2]}
  frameloop="always" // or "demand" or "never"
>
```

### JSX Components

| Three.js | R3F JSX |
|---|---|
| `new THREE.Mesh()` | `<mesh>` |
| `new THREE.BoxGeometry()` | `<boxGeometry args={[1,1,1]} />` |
| `new THREE.MeshStandardMaterial()` | `<meshStandardMaterial color="red" />` |
| `scene.add(obj)` | Automatic via JSX tree |
| `camera.lookAt()` | `<OrbitControls />` |

### useFrame Hook

```tsx
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

function RotatingBox() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });
  
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  );
}
```

### R3F vs Vanilla Three.js

| Feature | R3F | Vanilla Three.js |
|---|---|---|
| Syntax | Declarative JSX | Imperative |
| Scene graph | React tree | Manual hierarchy |
| State | React hooks | Manual variables |
| Lifecycle | React + useFrame | Manual animate loop |
| Events | React handlers | Manual raycasting |

## کد مهم

```tsx
// Basic setup
<Canvas camera={{ position: [5, 5, 5], fov: 50 }} shadows>
  <ambientLight intensity={0.5} />
  <directionalLight position={[10, 10, 5]} intensity={1} />
  <RotatingBox />
  <OrbitControls />
</Canvas>
```

## اشتباهات رایج

- ❌ Creating objects every render → use useMemo/refs.
- ❌ Updating state every frame → use refs.
- ❌ Not disposing resources → memory leaks.
- ❌ Wrong event handling → use onPointer events.

## Design Notes

- R3F = React way of doing 3D.
- Declarative = easier to reason about.
- JSX = familiar to React developers.
- useFrame = animation loop.
- drei = helpers for common tasks.

## جمع‌بندی

- R3F = declarative 3D in React.
- Canvas = root component.
- JSX = Three.js objects as components.
- useFrame = per-frame animation.
- R3F vs Three.js = React vs vanilla.

## جلسهٔ بعد

جلسهٔ ۷۸ — drei Helpers.

## لینک‌ها

- جلسهٔ ۱۳ — scene-camera-renderer
- جلسهٔ ۱۴ — animation-loop-clock
- جلسهٔ ۲۲ — controls
