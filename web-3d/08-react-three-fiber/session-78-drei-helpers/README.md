# جلسهٔ ۷۸ — drei Helpers

## اهداف

- drei ecosystem برای React Three Fiber.
- Controls: OrbitControls, MapControls.
- Loaders: useGLTF, useTexture, useLoader.
- Helpers: Grid, Html, Text, Environment.
- Performance tips.

## پیش‌نیاز

جلسهٔ ۷۷ (r3f-fundamentals)

## مدت

۱٫۵ ساعت

## تئوری

### drei Categories

| Category | Helpers | Use Case |
|---|---|---|
| Controls | OrbitControls, MapControls | Camera navigation |
| Loaders | useGLTF, useTexture, useLoader | Asset loading |
| Helpers | Grid, Html, Text, Billboard | Visual aids |
| Environments | Environment, Lightformer | Lighting |
| Effects | Bloom, DepthOfField | Post-processing |
| Physics | Physics, RigidBody | Physics |

### Controls

```tsx
import { OrbitControls } from '@react-three/drei';

<OrbitControls 
  enablePan={true}
  enableZoom={true}
  minDistance={2}
  maxDistance={20}
  target={[0, 0, 0]}
/>
```

### Loaders

```tsx
import { useGLTF, useTexture } from '@react-three/drei';

function Model() {
  const { scene } = useGLTF('/model.glb');
  const texture = useTexture('/texture.jpg');
  return <primitive object={scene} />;
}

// Preload
useGLTF.preload('/model.glb');
```

### Environment & Lighting

```tsx
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';

<Environment resolution={256}>
  <Lightformer intensity={2} position={[0, 5, 0]} />
</Environment>

<ContactShadows position={[0, -1, 0]} opacity={0.5} scale={10} />
```

### Html & Text

```tsx
import { Html, Text } from '@react-three/drei';

<mesh>
  <boxGeometry />
  <Html position={[0, 1, 0]} center distanceFactor={10}>
    <div>Label</div>
  </Html>
</mesh>

<Text position={[0, 2, 0]} fontSize={0.5}>
  Hello 3D
</Text>
```

## کد مهم

```tsx
// Complete example
<Canvas>
  <ambientLight intensity={0.5} />
  <directionalLight position={[10, 10, 5]} />
  
  <Environment preset="studio" />
  <ContactShadows />
  
  <Model />
  <Text position={[0, 2, 0]}>Hello</Text>
  
  <OrbitControls />
</Canvas>
```

## اشتباهات رایج

- ❌ Not preloading models → flicker.
- ❌ Real shadows for simple scenes → slow.
- ❌ Too many Html elements → DOM overhead.
- ❌ High-res Environment on mobile → memory.

## Design Notes

- drei = productivity helpers.
- Preload = smooth loading.
- ContactShadows = fast shadows.
- Environment = professional lighting.
- Html = DOM in 3D space.

## جمع‌بندی

- drei = essential R3F helpers.
- Controls = camera navigation.
- Loaders = asset management.
- Environment = lighting setup.
- Performance = preload, contact shadows, low-res env.

## جلسهٔ بعد

جلسهٔ ۷۹ — R3F Hooks.

## لینک‌ها

- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۲۲ — controls
- جلسهٔ ۲۴ — loaders-loading-manager
