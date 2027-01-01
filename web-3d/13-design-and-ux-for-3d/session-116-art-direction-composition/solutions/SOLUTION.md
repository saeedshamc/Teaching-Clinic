# راه‌حل تمرین‌های جلسهٔ ۱۱۶

## ۱. Rule of thirds

```ts
const thirds = ruleOfThirds();
expect(thirds.intersections).toHaveLength(9);
```

## ۲. Focal point

```ts
classifyFocalPoint(0.8) → 'primary'
classifyFocalPoint(0.5) → 'secondary'
classifyFocalPoint(0.2) → 'accent'
```

## ۳. Attention scoring

```ts
const elements = [
  { id: 'hero', importance: 0.9, contrast: 0.8, motion: 0.7, size: 1 },
  { id: 'text', importance: 0.6, contrast: 0.9, motion: 0, size: 0.5 },
  { id: 'bg', importance: 0.2, contrast: 0.3, motion: 0, size: 1 },
];
sortByAttention(elements)[0].id === 'hero';
```

## ۴. Camera fit

```ts
const dist = fitDistance(2, 60, 1.6, 1.2);
// dist ≈ 3-4 for fov 60
```

## ۵. Composition analyzer

```ts
function analyzeScene(elements: VisualElement[], screenPositions: {x,y}[]) {
  const thirdsCount = screenPositions.filter(p => onThirdsIntersection(p.x, p.y)).length;
  const primaryCount = elements.filter(e => classifyFocalPoint(e.importance) === 'primary').length;
  return { thirdsCount, primaryCount, hasHierarchy: primaryCount === 1 };
}
```

## ۶. Color palette

```ts
function complementary(hex: string): string {
  // Convert to HSL, add 180° to hue
  // Return complementary color
}
```

## ۷. Auto-framing

```ts
function frameSubject(camera: Camera, subject: Vec3, subjectSize: number) {
  const dist = fitDistance(subjectSize, camera.fov, camera.aspect);
  const offset = thirdsFramingOffset(camera.aspect);
  camera.position.set(subject.x + offset.x * dist, subject.y, subject.z + dist);
  camera.lookAt(subject);
}
```

## ۸. Visual hierarchy UI

```tsx
// Sort elements by attention score
// Display as list with score bars
// Drag to reorder → updates importance
```
