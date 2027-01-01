# جلسهٔ ۸۸ — R3F Events & Interaction

## اهداف

- Pointer events در R3F (onClick, onPointerOver, etc.).
- Raycasting و event propagation.
- Hover effects و cursor management.
- Drag controls و gestures.

## پیش‌نیاز

جلسهٔ ۸۷ (reusable-3d-components), جلسهٔ ۸۴ (r3f-performance-patterns), جلسهٔ ۲۳ (raycasting-picking)

## مدت

۱٫۵ ساعت

## تئوری

### Event System

R3F از raycasting برای pointer events استفاده می‌کند. هر mesh می‌تواند event handlers داشته باشد:

```tsx
<mesh
  onClick={(e) => console.log('clicked', e.point)}
  onPointerOver={(e) => console.log('hover')}
  onPointerOut={(e) => console.log('leave')}
  onPointerDown={(e) => console.log('down')}
  onPointerUp={(e) => console.log('up')}
>
  <boxGeometry />
  <meshStandardMaterial />
</mesh>
```

### Event Object

```ts
interface ThreeEvent<PointerEvent> {
  point: Vector3;        // intersection point
  distance: number;      // distance from camera
  object: Object3D;      // the mesh
  uv?: Vector2;          // texture coordinates
  normal?: Vector3;      // surface normal
  eventObject: Object3D; // object that registered the handler
  nativeEvent: PointerEvent; // original DOM event
}
```

### Hover Effects

```tsx
function InteractiveMesh() {
  const [hovered, setHovered] = useState(false);
  return (
    <mesh
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.1 : 1}
    >
      <boxGeometry />
      <meshStandardMaterial color={hovered ? 'hotpink' : 'white'} />
    </mesh>
  );
}
```

### Cursor Management

```tsx
function Cursor() {
  const [cursor, setCursor] = useState('default');
  useEffect(() => {
    document.body.style.cursor = cursor;
  }, [cursor]);
  return null;
}

<mesh onPointerOver={() => setCursor('pointer')} onPointerOut={() => setCursor('default')}>
```

### Drag Controls

```tsx
function DraggableBox() {
  const meshRef = useRef<Mesh>(null);
  const [dragging, setDragging] = useState(false);

  useFrame(() => {
    if (meshRef.current && dragging) {
      // Update position based on pointer
    }
  });

  return (
    <mesh
      ref={meshRef}
      onPointerDown={() => setDragging(true)}
      onPointerUp={() => setDragging(false)}
    >
      <boxGeometry />
      <meshStandardMaterial />
    </mesh>
  );
}
```

### Event Propagation

```tsx
<group onClick={(e) => {
  e.stopPropagation(); // prevent parent handlers
}}>
  <mesh onClick={(e) => console.log('mesh clicked')}>
```

## کد مهم

```tsx
// Complete interactive component
function InteractiveProduct() {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  return (
    <mesh
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'default';
      }}
      onClick={(e) => {
        e.stopPropagation();
        setClicked(!clicked);
      }}
      scale={hovered ? 1.05 : 1}
    >
      <boxGeometry />
      <meshStandardMaterial
        color={clicked ? '#ff0000' : hovered ? '#ff8800' : '#ffffff'}
        emissive={hovered ? '#ff4400' : '#000000'}
        emissiveIntensity={hovered ? 0.3 : 0}
      />
    </mesh>
  );
}
```

## اشتباهات رایج

- ❌ Not stopping propagation → unexpected behavior.
- ❌ Not resetting cursor → stuck cursor.
- ❌ Heavy work in event handlers → jank.
- ❌ Not using refs for drag → re-renders.
- ❌ Ignoring touch events → mobile broken.

## Design Notes

- Hover = visual feedback.
- Click = action trigger.
- Drag = direct manipulation.
- Cursor = affordance.
- Events = user intent.

## جمع‌بندی

- Pointer events = raycasting-based.
- Hover = onPointerOver/Out.
- Drag = onPointerDown + move.
- stopPropagation = control flow.
- Cursor = UX feedback.

## جلسهٔ بعد

جلسهٔ ۸۹ — R3F Custom Shaders.

## لینک‌ها

- جلسهٔ ۸۷ — reusable-3d-components
- جلسهٔ ۸۴ — r3f-performance-patterns
- جلسهٔ ۲۳ — raycasting-picking
- جلسهٔ ۷۴ — shader-debugging
