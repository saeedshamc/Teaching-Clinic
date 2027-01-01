# جلسهٔ ۸۷ — Reusable 3D Components

## اهداف

- ساخت component library برای 3D در React.
- الگوهای Compound Components و Context.
- Prop validation و variant system.
- Composition و slots.

## پیش‌نیاز

جلسهٔ ۸۶ (r3f-in-nextjs), جلسهٔ ۸۴ (r3f-performance-patterns)

## مدت

۱٫۵ ساعت

## تئوری

### چرا Component Library؟

در پروژه‌های بزرگ، 3D components تکرار می‌شوند: Product Viewer، Hero Scene، UI Elements. بدون abstraction، code تکراری و maintenance سخت می‌شود.

### الگوی پایه

```tsx
interface ProductViewerProps {
  model: string;
  color?: string;
  autoRotate?: boolean;
  quality?: 'low' | 'medium' | 'high';
}

export function ProductViewer({ model, color, autoRotate, quality }: ProductViewerProps) {
  const { scene } = useGLTF(model);
  return (
    <Canvas dpr={quality === 'high' ? [1, 2] : 1}>
      <Suspense fallback={<Loader />}>
        <primitive object={scene} />
      </Suspense>
      <OrbitControls autoRotate={autoRotate} />
    </Canvas>
  );
}
```

### Compound Components

```tsx
<Scene>
  <Scene.Lights />
  <Scene.Model src="/model.glb" />
  <Scene.Controls type="orbit" />
</Scene>
```

```tsx
function Scene({ children }: { children: React.ReactNode }) {
  return (
    <Canvas>
      <SceneContext.Provider value={{}}>
        {children}
      </SceneContext.Provider>
    </Canvas>
  );
}

Scene.Lights = function Lights() { return <ambientLight />; };
Scene.Model = function Model({ src }) { /* ... */ };
Scene.Controls = function Controls({ type }) { /* ... */ };
```

### Variant System

```tsx
const variants = {
  primary: { color: '#3b82f6', metalness: 0.8 },
  secondary: { color: '#64748b', metalness: 0.5 },
} as const;

type Variant = keyof typeof variants;

interface Button3DProps extends MeshProps {
  variant?: Variant;
}

function Button3D({ variant = 'primary', ...props }: Button3DProps) {
  const v = variants[variant];
  return <Mesh color={v.color} metalness={v.metalness} {...props} />;
}
```

### Context برای Scene-wide State

```tsx
interface SceneContextValue {
  quality: 'low' | 'medium' | 'high';
  theme: 'light' | 'dark';
  setQuality: (q: 'low' | 'medium' | 'high') => void;
}

const SceneContext = createContext<SceneContextValue>(null!);

export function useScene() {
  return useContext(SceneContext);
}
```

### Slot Pattern

```tsx
interface Card3DProps {
  header?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

function Card3D({ header, children, footer }: Card3DProps) {
  return (
    <group>
      {header && <Header3D>{header}</Header3D>}
      <Body3D>{children}</Body3D>
      {footer && <Footer3D>{footer}</Footer3D>}
    </group>
  );
}
```

## کد مهم

```tsx
// Configurable mesh component
interface Mesh3DProps {
  geometry: 'box' | 'sphere' | 'cylinder';
  color: string;
  position?: [number, number, number];
  scale?: number | [number, number, number];
}

export function Mesh3D({ geometry, color, position = [0, 0, 0], scale = 1 }: Mesh3DProps) {
  const scaleArr = Array.isArray(scale) ? scale : [scale, scale, scale];
  return (
    <mesh position={position} scale={scaleArr}>
      {geometry === 'box' && <boxGeometry />}
      {geometry === 'sphere' && <sphereGeometry />}
      {geometry === 'cylinder' && <cylinderGeometry />}
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

// Usage
<Mesh3D geometry="sphere" color="#ff0000" position={[0, 2, 0]} scale={2} />
```

## اشتباهات رایج

- ❌ Hard-coded values → not reusable.
- ❌ No prop validation → runtime errors.
- ❌ Not memoizing → unnecessary re-renders.
- ❌ Mixing concerns → hard to test.
- ❌ No TypeScript types → no IntelliSense.

## Design Notes

- Props = configuration interface.
- Variants = predefined styles.
- Context = shared scene state.
- Slots = flexible composition.
- Memo = performance.

## جمع‌بندی

- Component library = reusability.
- Props + variants = flexibility.
- Context = shared state.
- Slots = composition.
- TypeScript = type safety.

## جلسهٔ بعد

جلسهٔ ۸۸ — R3F Events & Interaction.

## لینک‌ها

- جلسهٔ ۸۷ — reusable-3d-components
- جلسهٔ ۸۶ — r3f-in-nextjs
- جلسهٔ ۸۴ — r3f-performance-patterns
