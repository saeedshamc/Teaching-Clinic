# راه‌حل تمرین‌های جلسهٔ ۸۰

## ۱. Basic store

```tsx
const useSceneStore = create<SceneState>((set) => ({
  selectedObject: null,
  selectObject: (id) => set({ selectedObject: id }),
}));
```

## ۲. Selector

```tsx
const isSelected = useSceneStore((s) => s.selectedObject === id);
// Only re-renders when selectedObject changes
```

## ۳. Persistent

```tsx
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({ quality: 'high', shadows: true }),
    { name: 'settings' }
  )
);
```

## ۴. Multiple stores

```tsx
// UI store
const useUIStore = create((set) => ({ panelOpen: false }));

// 3D store
const useSceneStore = create((set) => ({ selected: null }));

// Use both
const panelOpen = useUIStore((s) => s.panelOpen);
const selected = useSceneStore((s) => s.selected);
```

## ۵. Store actions

```tsx
const useHistoryStore = create((set) => ({
  past: [],
  present: null,
  future: [],
  
  undo: () => set((state) => ({
    past: state.past.slice(0, -1),
    present: state.past[state.past.length - 1],
    future: [state.present, ...state.future],
  })),
}));
```

## ۶. Middleware

```tsx
const logger = (config) => (set, get, api) =>
  config(
    (...args) => {
      console.log('State change:', args);
      set(...args);
    },
    get,
    api
  );

export const useStore = create(logger((set) => ({ ... })));
```

## ۷. Store patterns

```tsx
// Factory
function createSceneStore(initialState) {
  return create((set) => ({ ...initialState, ...actions }));
}

// Singleton
export const sceneStore = createSceneStore(defaultState);
```

## ۸. Performance

```ts
// Selectors prevent unnecessary re-renders
// Use React DevTools Profiler
// Compare with/without selectors
// Zustand is very fast — minimal overhead
```
