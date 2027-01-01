# راه‌حل تمرین‌های جلسهٔ ۷۸

## ۱. OrbitControls

```tsx
<OrbitControls 
  enablePan={true}
  enableZoom={true}
  minDistance={2}
  maxDistance={20}
  target={[0, 0, 0]}
/>
```

## ۲. useGLTF

```tsx
import { useGLTF } from '@react-three/drei';

function Model() {
  const { scene } = useGLTF('/model.glb');
  return <primitive object={scene} />;
}

useGLTF.preload('/model.glb');
```

## ۳. Environment

```tsx
import { Environment, Lightformer } from '@react-three/drei';

<Environment resolution={256}>
  <Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
  <Lightformer intensity={1} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[10, 1, 1]} />
</Environment>
```

## ۴. ContactShadows

```tsx
import { ContactShadows } from '@react-three/drei';

<ContactShadows 
  position={[0, -1, 0]}
  opacity={0.5}
  scale={10}
  blur={2}
  far={4}
  resolution={256}
/>
```

## ۵. Html label

```tsx
import { Html } from '@react-three/drei';

<mesh>
  <boxGeometry />
  <Html position={[0, 1, 0]} center distanceFactor={10}>
    <div className="label">Click me!</div>
  </Html>
</mesh>
```

## ۶. Text 3D

```tsx
import { Text } from '@react-three/drei';

<Text position={[0, 2, 0]} fontSize={0.5} color="#ffffff">
  Hello 3D World
</Text>
```

## ۷. Custom helper

```tsx
function Label({ text, position }) {
  return (
    <Html position={position} center>
      <div className="label">{text}</div>
    </Html>
  );
}
```

## ۸. Performance

```ts
// drei helpers are optimized
// Main overhead: Html (DOM), Text (font loading)
// Use sparingly on mobile
// Preload assets to avoid flicker
```
