# راه‌حل تمرین‌های جلسهٔ ۷۹

## ۱. useFrame animation

```tsx
function RotatingMesh() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    ref.current.rotation.y += delta;
    ref.current.rotation.x += delta * 0.5;
  });
  return <mesh ref={ref}><boxGeometry /><meshStandardMaterial /></mesh>;
}
```

## ۲. useThree

```tsx
function SceneAccess() {
  const { camera, scene, size } = useThree();
  console.log('Camera position:', camera.position);
  return null;
}
```

## ۳. Camera follow

```tsx
function CameraFollow() {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));
  
  useFrame((state, delta) => {
    const angle = state.clock.elapsedTime * 0.5;
    camera.position.set(
      Math.sin(angle) * 5,
      2,
      Math.cos(angle) * 5
    );
    camera.lookAt(target.current);
  });
  
  return null;
}
```

## ۴. useLoader

```tsx
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Suspense } from 'react';

function Model() {
  const gltf = useLoader(GLTFLoader, '/model.glb');
  return <primitive object={gltf.scene} />;
}

<Suspense fallback={<Loading />}>
  <Model />
</Suspense>
```

## ۵. Custom hook

```tsx
function useRotation(speed = 1) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 0.5;
  });
  return ref;
}

// Usage
const meshRef = useRotation(2);
```

## ۶. Multiple useFrames

```tsx
useFrame((state, delta) => {
  // Priority 0 (default) — runs first
  meshRef.current.rotation.x += delta;
}, 0);

useFrame((state, delta) => {
  // Priority 1 — runs after
  camera.position.lerp(target, delta);
}, 1);
```

## ۷. Hook composition

```tsx
function useAnimation() {
  const ref = useRef();
  const { camera } = useThree();
  
  useFrame((state, delta) => {
    ref.current.rotation.y += delta;
    camera.position.x = Math.sin(state.clock.elapsedTime) * 5;
  });
  
  return ref;
}
```

## ８. Performance

```ts
// useFrame runs every frame — keep it light
// Use refs for per-frame values
// Minimize state updates
// Use priority to control order
// Profile with React DevTools
```
