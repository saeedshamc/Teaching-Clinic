# راه‌حل تمرین‌های جلسهٔ ۷۷

## ۱. Basic scene

```tsx
<Canvas camera={{ position: [5, 5, 5] }}>
  <ambientLight intensity={0.5} />
  <directionalLight position={[10, 10, 5]} />
  <mesh>
    <boxGeometry args={[1, 1, 1]} />
    <meshStandardMaterial color="hotpink" />
  </mesh>
  <OrbitControls />
</Canvas>
```

## ۲. Canvas config

```tsx
<Canvas
  camera={{ position: [5, 5, 5], fov: 50 }}
  gl={{ antialias: true }}
  shadows
  dpr={[1, 2]}
>
```

## ۳. Rotating box

```tsx
function RotatingBox() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    ref.current.rotation.x += delta;
    ref.current.rotation.y += delta * 0.5;
  });
  return <mesh ref={ref}><boxGeometry /><meshStandardMaterial color="red" /></mesh>;
}
```

## ۴. Interactive

```tsx
const [hovered, setHovered] = useState(false);
<mesh
  onPointerOver={() => setHovered(true)}
  onPointerOut={() => setHovered(false)}
>
  <meshStandardMaterial color={hovered ? 'orange' : 'pink'} />
</mesh>
```

## ۵. Model loader

```tsx
import { useGLTF } from '@react-three/drei';
function Model() {
  const { scene } = useGLTF('/model.glb');
  return <primitive object={scene} />;
}
```

## ۶. Multiple objects

```tsx
<group>
  <mesh position={[-2, 0, 0]}><sphereGeometry /></mesh>
  <mesh position={[0, 0, 0]}><boxGeometry /></mesh>
  <mesh position={[2, 0, 0]}><coneGeometry /></mesh>
</group>
```

## ۷. Custom hook

```tsx
function useRotation(speed = 1) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 0.5;
  });
  return ref;
}
```

## ۸. Performance

```ts
// R3F overhead is minimal
// Main bottleneck is still GPU/rendering
// Use React DevTools Profiler to check re-renders
// Use useMemo/useCallback for expensive operations
```
