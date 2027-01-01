# جلسهٔ ۸۱ — Leva Controls

## اهداف

- Leva برای tweakable parameters.
- Control types: number, color, boolean, select, vector.
- Folders برای organization.
- Zustand integration.
- Performance notes.

## پیش‌نیاز

جلسهٔ ۸۰ (zustand-state), جلسهٔ ۷۷ (r3f-fundamentals)

## مدت

۱ ساعت

## تئوری

### Leva Basics

```tsx
import { useControls } from 'leva';

function Scene() {
  const { intensity, color, enabled } = useControls({
    intensity: { value: 1, min: 0, max: 2, step: 0.1 },
    color: { value: '#ff0000' },
    enabled: { value: true },
  });
  
  return (
    <Canvas>
      <directionalLight intensity={intensity} color={color} />
      {enabled && <mesh>...</mesh>}
    </Canvas>
  );
}
```

### Control Types

| Type | Params | Example |
|---|---|---|
| number | min, max, step | `{ value: 0.5, min: 0, max: 1 }` |
| color | label | `{ value: '#ff0000' }` |
| boolean | label | `{ value: true }` |
| select | options | `{ value: 'low', options: ['low','high'] }` |
| vector3 | label | `{ value: { x:0, y:0, z:0 } }` |
| folder | label, collapsed | `{ label: 'Lighting' }` |

### With Folders

```tsx
const { lightIntensity, lightColor, roughness, metalness } = useControls({
  lighting: {
    lightIntensity: { value: 1, min: 0, max: 2 },
    lightColor: { value: '#ffffff' },
  },
  material: {
    roughness: { value: 0.5, min: 0, max: 1 },
    metalness: { value: 0.0, min: 0, max: 1 },
  },
});
```

### With Zustand

```tsx
import { create } from 'zustand';
import { useControls } from 'leva';

const useSettingsStore = create((set) => ({
  quality: 'high',
  shadows: true,
  setQuality: (q) => set({ quality: q }),
  toggleShadows: () => set((s) => ({ shadows: !s.shadows })),
}));

function SettingsPanel() {
  const { quality, shadows } = useSettingsStore();
  const setQuality = useSettingsStore((s) => s.setQuality);
  const toggleShadows = useSettingsStore((s) => s.toggleShadows);
  
  useControls({
    quality: { value: quality, options: ['low', 'medium', 'high'], onChange: setQuality },
    shadows: { value: shadows, onChange: toggleShadows },
  });
  
  return null;
}
```

## کد مهم

```tsx
// Basic usage
const controls = useControls({
  intensity: { value: 1, min: 0, max: 2, step: 0.1 },
  color: { value: '#ff0000' },
  enabled: { value: true },
});

// With onChange
const { intensity } = useControls({
  intensity: { value: 1, min: 0, max: 2, onChange: (v) => updateScene(v) },
});
```

## اشتباهات رایج

- ❌ Using in production → dev tool only.
- ❌ Too many controls → overwhelming UI.
- ❌ Not grouping → hard to navigate.
- ❌ Expensive onChange → performance issues.

## Design Notes

- Leva = development tool.
- Tweak parameters without code changes.
- Folders = organization.
- Zustand = persistent settings.
- Collapsed mode = cleaner UI.

## جمع‌بندی

- Leva = tweakable parameters.
- Control types = number, color, boolean, select, vector.
- Folders = organization.
- Zustand = persistence.
- Development only, not production.

## جلسهٔ بعد

جلسهٔ ۸۲ — R3F Postprocessing.

## لینک‌ها

- جلسهٔ ۸۰ — zustand-state
- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۳۲ — post-processing-intro
