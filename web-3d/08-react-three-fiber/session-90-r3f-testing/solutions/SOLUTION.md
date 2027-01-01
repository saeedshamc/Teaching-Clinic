# راه‌حل تمرین‌های جلسهٔ ۹۰

## ۱. Pure function

```ts
function meshConfigFromProps(props: { color?: string; scale?: number }) {
  return { color: props.color ?? '#fff', scale: props.scale ?? 1 };
}

expect(meshConfigFromProps({})).toEqual({ color: '#fff', scale: 1 });
```

## ۲. Mock mesh

```ts
function createMockMesh() {
  return {
    position: { x: 0, y: 0, z: 0 },
    rotation: { x: 0, y: 0, z: 0 },
    scale: { x: 1, y: 1, z: 1 },
    visible: true,
  };
}
```

## ۳. State machine

```ts
function nextState(s: AnimState, e: AnimEvent): AnimState {
  if (e === 'enter') return 'hover';
  if (e === 'click') return 'active';
  if (e === 'leave') return s === 'active' ? 'active' : 'idle';
  return s;
}
```

## ۴. Frame simulator

```ts
class FrameSimulator {
  private time = 0;
  private dt = 1 / 60;
  step() { this.time += this.dt; }
  getTime() { return this.time; }
}
```

## ۵. Lerp

```ts
function lerp(start: number, target: number, t: number) {
  return start + (target - start) * t;
}
expect(lerp(0, 10, 0.5)).toBe(5);
```

## ۶. Easing

```ts
function easeOutCubic(t: number) { return 1 - Math.pow(1 - t, 3); }
function easeInOut(t: number) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
```

## ۷. Component test

```tsx
import { create } from '@react-three/test-renderer';
const { scene } = await create(<mesh><boxGeometry /></mesh>);
expect(scene.children).toHaveLength(1);
```

## ۸. Integration test

```tsx
// Test multiple components together
// Use test-renderer for scene graph
// Verify interactions between components
```
