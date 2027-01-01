# جلسهٔ ۸۰ — Zustand State Management

## اهداف

- Zustand برای state management در React 3D.
- Store patterns برای 3D scenes.
- Selectors برای performance.
- Persistence برای settings.
- Zustand vs Context vs Redux.

## پیش‌نیاز

جلسهٔ ۷۷ (r3f-fundamentals), جلسهٔ ۷۹ (r3f-hooks)

## مدت

۱٫۵ ساعت

## تئوری

### Zustand Basics

```tsx
import { create } from 'zustand';

interface SceneState {
  selectedObject: string | null;
  hoveredObject: string | null;
  isPaused: boolean;
  
  selectObject: (id: string | null) => void;
  hoverObject: (id: string | null) => void;
  togglePause: () => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  selectedObject: null,
  hoveredObject: null,
  isPaused: false,
  
  selectObject: (id) => set({ selectedObject: id }),
  hoverObject: (id) => set({ hoveredObject: id }),
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
}));
```

### Usage in Components

```tsx
function SceneObject({ id }: { id: string }) {
  const isSelected = useSceneStore((state) => state.selectedObject === id);
  const isHovered = useSceneStore((state) => state.hoveredObject === id);
  const selectObject = useSceneStore((state) => state.selectObject);
  const hoverObject = useSceneStore((state) => state.hoverObject);
  
  return (
    <mesh
      onClick={() => selectObject(id)}
      onPointerOver={() => hoverObject(id)}
      onPointerOut={() => hoverObject(null)}
    >
      <meshStandardMaterial color={isSelected ? 'orange' : isHovered ? 'yellow' : 'white'} />
    </mesh>
  );
}
```

### Persistence

```tsx
import { persist } from 'zustand/middleware';

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      quality: 'high',
      shadows: true,
      antialias: true,
      setQuality: (q) => set({ quality: q }),
    }),
    { name: 'scene-settings' }
  )
);
```

### Zustand vs Alternatives

| Feature | Zustand | Context | Redux |
|---|---|---|---|
| Bundle size | ~1KB | 0KB | ~10KB+ |
| Boilerplate | Minimal | Medium | High |
| Selectors | Built-in | Manual | reselect |
| Best for | Most apps | Simple state | Complex apps |

## کد مهم

```tsx
// Store with selectors
const selected = useStore((s) => s.selectedObject);
const hovered = useStore((s) => s.hoveredObject);

// Actions
const selectObject = useStore((s) => s.selectObject);
const hoverObject = useStore((s) => s.hoverObject);

// In component
<mesh
  onClick={() => selectObject(id)}
  onPointerOver={() => hoverObject(id)}
>
```

## اشتباهات رایج

- ❌ Storing THREE.Object3D in state → not serializable.
- ❌ Not using selectors → unnecessary re-renders.
- ❌ Updating state every frame → use refs.
- ❌ Mixing UI and 3D state → separate stores.

## Design Notes

- Zustand = lightweight, simple.
- Selectors = prevent re-renders.
- Store IDs not objects.
- Refs for per-frame values.
- Persist for user settings.

## جمع‌بندی

- Zustand = minimal boilerplate.
- Selectors = performance.
- Persistence = user preferences.
- Separate UI/3D state.
- Store IDs not objects.

## جلسهٔ بعد

جلسهٔ ۸۱ — Leva Controls.

## لینک‌ها

- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۷۹ — r3f-hooks
- جلسهٔ ۸۴ — r3f-performance-patterns
