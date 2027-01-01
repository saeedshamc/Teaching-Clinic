# راه‌حل تمرین‌های جلسهٔ ۷۰

## ۱. Fresnel

```ts
const fresnel = createFresnelEffect({
  color: [0, 0.5, 1], power: 3
});
// Inject via onBeforeCompile
```

## ۲. Validation

```ts
const issues = validateFresnelParams({ color: [1, 0, 0], power: 0 });
// Returns: ["Power must be > 0"]
```

## ۳. Dissolve animation

```ts
// In animate loop
material.userData.shader.uniforms.dissolveProgress.value = 
  (Math.sin(time * 0.5) + 1) * 0.5; // Oscillate 0-1
```

## ۴. Reveal

```ts
const reveal = createRevealEffect({
  progress: 0.5, color: [1, 1, 1], softness: 0.1
});
```

## ۵. Combined

```ts
// Apply fresnel first, then dissolve
// Or use separate materials for different parts
```

## ۶. Custom noise

```ts
// Generate noise texture procedurally
const canvas = document.createElement('canvas');
// ... draw noise ...
const texture = new THREE.CanvasTexture(canvas);
material.uniforms.dissolveMap.value = texture;
```

## ۷. Effect library

```ts
const EffectPresets = {
  energyShield: { fresnel: { color: [0, 0.5, 1], power: 2 } },
  disintegration: { dissolve: { progress: 0.5, edgeColor: [1, 0, 0] } },
  scanReveal: { reveal: { progress: 0.5, color: [0, 1, 0] } },
};
```

## ۸. Performance

```ts
// Fresnel = cheap (few ops)
// Dissolve = medium (texture lookup + discard)
// Reveal = cheap (smoothstep + discard)
// Multiple = still OK for < 100 materials
```
