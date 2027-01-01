# راه‌حل تمرین‌های جلسهٔ ۸۷

## ۱. Basic component

```tsx
interface Mesh3DProps {
  geometry: 'box' | 'sphere';
  color: string;
  position?: [number, number, number];
}

export function Mesh3D({ geometry, color, position = [0, 0, 0] }: Mesh3DProps) {
  return (
    <mesh position={position}>
      {geometry === 'box' && <boxGeometry />}
      {geometry === 'sphere' && <sphereGeometry />}
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
```

## ۲. Prop validation

```tsx
function validateProps(props: Mesh3DProps): string[] {
  const errors: string[] = [];
  if (!['box', 'sphere'].includes(props.geometry)) errors.push('invalid geometry');
  if (!/^#[0-9a-fA-F]{6}$/.test(props.color)) errors.push('invalid color');
  return errors;
}
```

## ۳. Variant system

```tsx
const variants = {
  primary: { color: '#3b82f6', metalness: 0.8 },
  secondary: { color: '#64748b', metalness: 0.5 },
} as const;

function Button3D({ variant = 'primary', ...props }) {
  const v = variants[variant];
  return <Mesh3D color={v.color} metalness={v.metalness} {...props} />;
}
```

## ۴. Context

```tsx
const SceneContext = createContext({ quality: 'high', theme: 'light' });

function useScene() {
  return useContext(SceneContext);
}
```

## ۵. Compound components

```tsx
function Scene({ children }) {
  return <Canvas><SceneContext.Provider>{children}</SceneContext.Provider></Canvas>;
}
Scene.Lights = () => <ambientLight />;
Scene.Model = ({ src }) => <Model src={src} />;
Scene.Controls = ({ type }) => <OrbitControls />;
```

## ۶. Slot pattern

```tsx
function Card3D({ header, children, footer }) {
  return (
    <group>
      {header}
      {children}
      {footer}
    </group>
  );
}
```

## ۷. Component library

```tsx
// Export all components
export { Mesh3D, Button3D, Card3D, Scene, Model3D, Lights3D };
```

## ۸. Documentation

```md
# Component Library

## Mesh3D
- geometry: 'box' | 'sphere' | 'cylinder'
- color: string (hex)
- position: [x, y, z]
- scale: number | [x, y, z]

## Button3D
- variant: 'primary' | 'secondary' | 'accent'
- ...Mesh3DProps
```
