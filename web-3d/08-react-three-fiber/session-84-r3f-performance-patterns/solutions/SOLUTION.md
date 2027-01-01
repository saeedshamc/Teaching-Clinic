# راه‌حل تمرین‌های جلسهٔ ۸۴

## ۱. Ref vs state

```tsx
function Mesh() {
  const meshRef = useRef<Mesh>(null);
  const [color, setColor] = useState('#ff0000');
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta;
  });
  return <mesh ref={meshRef}><boxGeometry /><meshStandardMaterial color={color} /></mesh>;
}
```

## ۲. Memo

```tsx
const HeavyMesh = React.memo(function HeavyMesh({ geo, mat }) {
  return <mesh geometry={geo} material={mat} />;
});
```

## ۳. Instancing

```tsx
<Instances limit={100} geometry={geo} material={mat}>
  {Array.from({ length: 100 }, (_, i) => (
    <Instance key={i} position={[i * 2, 0, 0]} />
  ))}
</Instances>
```

## ۴. Canvas optimizations

```tsx
<Canvas
  dpr={[1, 2]}
  frameloop="demand"
  gl={{ antialias: false, powerPreference: 'high-performance' }}
>
```

## ۵. Demand rendering

```tsx
const { invalidate } = useThree();
const [needsRender, setNeedsRender] = useState(false);

useFrame(() => {
  if (needsRender) {
    invalidate();
    setNeedsRender(false);
  }
});
```

## ۶. Custom memo

```tsx
const MemoMesh = React.memo(Mesh, (prev, next) => {
  return prev.position.x === next.position.x &&
         prev.rotation.y === next.rotation.y;
});
```

## ۷. Profiling

```tsx
// Count renders
const renders = useRef(0);
useEffect(() => { renders.current++; }, [props]);

// Or use React DevTools Profiler
```

## ۸. Adaptive quality

```tsx
const [quality, setQuality] = useState('high');
useFrame((state) => {
  const fps = 1 / state.clock.getDelta();
  if (fps < 30 && quality === 'high') setQuality('low');
});
```
