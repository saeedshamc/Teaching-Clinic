# راه‌حل تمرین‌های جلسهٔ ۸۱

## ۱. Basic controls

```tsx
const { intensity, color, enabled } = useControls({
  intensity: { value: 1, min: 0, max: 2, step: 0.1 },
  color: { value: '#ff0000' },
  enabled: { value: true },
});
```

## ۲. Folders

```tsx
const controls = useControls({
  lighting: {
    intensity: { value: 1, min: 0, max: 2 },
    color: { value: '#ffffff' },
  },
  material: {
    roughness: { value: 0.5, min: 0, max: 1 },
  },
});
```

## ۳. Zustand

```tsx
const useStore = create((set) => ({
  quality: 'high',
  setQuality: (q) => set({ quality: q }),
}));

useControls({
  quality: { value: quality, options: ['low','high'], onChange: setQuality },
});
```

## ۴. Custom controls

```tsx
// Leva supports custom components
// Use render prop or custom component
```

## ۵. Conditional

```tsx
const { showAdvanced } = useControls({ showAdvanced: { value: false } });
const controls = showAdvanced ? { ...advancedControls } : {};
useControls(controls);
```

## ۶. Schema

```tsx
const schema = {
  lighting: {
    intensity: { value: 1, min: 0, max: 2 },
    color: { value: '#ffffff' },
  },
};
useControls(schema);
```

## ۷. Presets

```tsx
// Leva has built-in preset system
// Or implement custom with Zustand persist
```

## ۸. Performance

```ts
// Leva re-renders on every change
// Use onChange for expensive updates
// Collapse folders to reduce DOM
// Development only — not production
```
