# راه‌حل تمرین‌های جلسهٔ ۱۱۷

## ۱. Three-point setup

```ts
expect(THREE_POINT_LIGHTING.key.intensity).toBeGreaterThan(THREE_POINT_LIGHTING.fill.intensity);
```

## ۲. Mood presets

```ts
const dramatic = analyzeMood(MOOD_PRESETS.find(m => m.name === 'Dramatic')!);
expect(dramatic.contrastRatio).toBeGreaterThan(5);
```

## ۳. Color temperature

```ts
colorTempToRGB('warm') → [1.0, 0.9, 0.8] // red > blue
colorTempToRGB('cool') → [0.8, 0.9, 1.0] // blue > red
```

## ۴. Shadow presets

```ts
SHADOW_PRESETS.low.mapSize === 512
SHADOW_PRESETS.medium.mapSize === 1024
SHADOW_PRESETS.high.mapSize === 2048
```

## ۵. Mood mixer

```ts
function blendMoods(a: MoodPreset, b: MoodPreset, t: number): MoodPreset {
  return {
    ...a,
    ambient: lerp(a.ambient, b.ambient, t),
    keyIntensity: lerp(a.keyIntensity, b.keyIntensity, t),
    // ... etc
  };
}
```

## ۶. Lighting rig generator

```ts
function createLightingRig(mood: MoodPreset): THREE.Group {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0xffffff, mood.ambient));
  // key, fill, rim lights with mood intensities
  return group;
}
```

## ۷. Auto-mood

```ts
function suggestMood(scene: Scene): MoodPreset {
  if (scene.hasProduct()) return MOOD_PRESETS.find(m => m.name === 'Natural');
  if (scene.isDark()) return MOOD_PRESETS.find(m => m.name === 'Dramatic');
  return MOOD_PRESETS.find(m => m.name === 'Warm & Cozy');
}
```

## ۸. Color grade preview

```tsx
// Sliders for exposure, contrast, saturation, temperature, tint
// Apply to renderer via post-processing shader
// Preview updates in real-time
```
