# جلسهٔ ۷۹ — R3F Hooks

## اهداف

- useFrame — animation loop hook.
- useThree — access Three.js context.
- useLoader — asset loading with Suspense.
- Hook patterns و best practices.

## پیش‌نیاز

جلسهٔ ۷۷ (r3f-fundamentals), جلسهٔ ۱۴ (animation-loop)

## مدت

۱٫۵ ساعت

## تئوری

### useFrame

```tsx
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

function RotatingBox() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    // state: { camera, scene, gl, size, ... }
    // delta: time since last frame (seconds)
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta;
    }
  });
  
  return <mesh ref={meshRef}>...</mesh>;
}
```

**Key points:**
- Runs every frame inside Canvas
- Use `delta` for frame-rate independent animation
- Use refs for per-frame values (not state)
- Priority parameter controls render order

### useThree

```tsx
import { useThree } from '@react-three/fiber';

function CameraController() {
  const { camera, scene, gl, size, viewport, pointer } = useThree();
  
  // Access and modify scene/camera
  useFrame((state, delta) => {
    camera.position.lerp(targetPosition, delta * 2);
    camera.lookAt(0, 0, 0);
  });
  
  return null;
}
```

**Returns:**
- `camera`: THREE.Camera
- `scene`: THREE.Scene
- `gl`: THREE.WebGLRenderer
- `size`: { width, height }
- `viewport`: { width, height, factor }
- `pointer`: { x, y }
- `clock`: THREE.Clock

### useLoader

```tsx
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Suspense } from 'react';

function Model() {
  const gltf = useLoader(GLTFLoader, '/model.glb');
  return <primitive object={gltf.scene} />;
}

// Usage with Suspense
<Suspense fallback={<Loading />}>
  <Model />
</Suspense>
```

**Convenience hooks:**
- `useGLTF` — for GLB/GLTF models
- `useTexture` — for images
- `useLoader` — generic loader

### Hook Patterns

```tsx
// Animation pattern
const ref = useRef();
useFrame((state, delta) => {
  ref.current.rotation.x += delta;
});

// Camera control
const { camera } = useThree();
useFrame((state, delta) => {
  camera.position.lerp(target, delta * 2);
});

// Responsive sizing
const { size } = useThree();
const scale = Math.min(size.width, size.height) / 10;

// Asset loading
const gltf = useLoader(GLTFLoader, '/model.glb');
```

## کد مهم

```tsx
// Complete example with hooks
function AnimatedModel() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { camera, size } = useThree();
  
  useFrame((state, delta) => {
    // Animation
    meshRef.current.rotation.y += delta;
    
    // Camera follow
    camera.position.x = Math.sin(state.clock.elapsedTime) * 5;
  });
  
  return <mesh ref={meshRef}>...</mesh>;
}
```

## اشتباهات رایج

- ❌ useFrame outside Canvas → doesn't work.
- ❌ Updating state in useFrame → re-render every frame.
- ❌ Not using delta → frame-rate dependent.
- ❌ useThree outside Canvas → no context.

## Design Notes

- useFrame = R3F animation loop.
- useThree = access Three.js internals.
- useLoader = Suspense-compatible loading.
- Refs = per-frame values.
- Delta = consistent animation speed.

## جمع‌بندی

- useFrame = every frame callback.
- useThree = scene/camera/renderer access.
- useLoader = asset loading with Suspense.
- Refs for animation, state for UI.
- Delta for frame-rate independence.

## جلسهٔ بعد

جلسهٔ ۸۰ — Zustand State Management.

## لینک‌ها

- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۷۸ — drei-helpers
- جلسهٔ ۱۴ — animation-loop-clock
