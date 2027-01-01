# راه‌حل تمرین‌های جلسهٔ ۱۱۳

## ۱. Comparison table

```ts
// Best per feature:
// Bundle size → PlayCanvas (800KB)
// Learning curve → Three.js (Low)
// WebGPU → Three.js/Babylon (Stable)
// Physics → Babylon (Havok built-in)
// Editor → Babylon/PlayCanvas
// React → Three.js (R3F)
// Mobile → PlayCanvas
```

## ۲. Minimal examples

```ts
// Babylon: class-based, Scene/Camera/Light/Mesh
// PlayCanvas: Entity-Component, AppBase/Entity/addComponent
// Three.js: Scene/Camera/Mesh/Material
```

## ۳. Engine selector

```ts
function chooseEngine(scenario: string): string {
  const s = scenario.toLowerCase();
  if (s.includes('mobile') && s.includes('game')) return 'playcanvas';
  if (s.includes('game')) return 'babylon';
  if (s.includes('product') || s.includes('marketing')) return 'three';
  return 'three';
}
```

## ۴. Bundle analysis

```ts
// PlayCanvas 800KB vs Babylon 1.5MB vs Three 600KB
// برای mobile: PlayCanvas یا Three.js
// برای desktop game: Babylon.js
```

## ۵. Feature matrix

```ts
const matrix = {
  'WebGPU': { three: '✅', babylon: '✅', playcanvas: '🔄' },
  'Physics': { three: '❌', babylon: '✅', playcanvas: '⚠️' },
  'Editor': { three: '❌', babylon: '✅', playcanvas: '✅' },
  'React': { three: '✅', babylon: '⚠️', playcanvas: '⚠️' },
};
```

## ۶. Migration estimate

```ts
// Three.js → Babylon.js
// - Scene/Camera/Renderer: similar (~80% compatible)
// - Materials: PBR similar but different API
// - Animation: mixer similar
// - Post-processing: completely different
// - Physics: need to add Havok
// Estimate: 2-4 weeks for medium project
```

## ۷. Hybrid approach

```ts
// Use Three.js for UI/product viewer
// Use Babylon.js for game section
// Share assets via glTF
// Route-based loading
```

## ۸. Performance benchmark

```ts
// Create same scene in each engine
// Measure: FPS, memory, load time
// Babylon likely slower (more features)
// PlayCanvas likely faster on mobile
// Three.js likely fastest for simple scenes
```
