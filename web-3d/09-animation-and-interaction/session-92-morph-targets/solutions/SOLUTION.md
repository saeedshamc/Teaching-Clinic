# راه‌حل تمرین‌های جلسهٔ ۹۲

## ۱. Basic morph

```tsx
geometry.morphAttributes.position = [
  new THREE.Float32BufferAttribute(smilePositions, 3),
];
mesh.morphTargetInfluences[0] = 0.5;
```

## ۲. Influence control

```tsx
mesh.morphTargetInfluences[0] = Math.max(0, Math.min(1, value));
```

## ۳. Expression presets

```ts
const EXPRESSIONS = {
  smile: { mouthSmile: 1, cheekRaise: 0.6 },
  blink: { eyeBlink: 1 },
};
```

## ۴. Lerp

```tsx
mesh.morphTargetInfluences[i] += (target - current) * delta * 10;
```

## ۵. Deformed vertex

```ts
function deformedVertex(base: number, target: number, influence: number) {
  return base + target * influence;
}
```

## ۶. Serialization

```ts
const data = mesh.morphTargetInfluences.slice();
mesh.morphTargetInfluences = data;
```

## ۷. Editor

```tsx
// UI with sliders for each morph target
// Preview deformed mesh
// Export influence values
```

## ۸. Performance

```ts
// Measure: vertex count * morph target count
// Too many targets = slow
// Use LOD for distant characters
// Consider skeletal for body animation
```
