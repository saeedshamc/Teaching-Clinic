# راه‌حل تمرین‌های جلسهٔ ۹۷

## ۱. Pointer state

```ts
interface PointerState {
  x: number; y: number; nx: number; ny: number;
  down: boolean; pointerType: string; id: number;
}
```

## ۲. Normalize

```ts
function normalizeCoords(x: number, y: number, w: number, h: number) {
  return [(x / w) * 2 - 1, -((y / h) * 2 - 1)];
}
```

## ۳. Touch tracker

```ts
class TouchTracker {
  private pointers = new Map<number, PointerState>();
  add(id: number, x: number, y: number) { this.pointers.set(id, { x, y, down: true }); }
  move(id: number, x: number, y: number) {
    const p = this.pointers.get(id);
    if (p) { p.x = x; p.y = y; }
  }
  up(id: number) { this.pointers.delete(id); }
  get count() { return this.pointers.size; }
}
```

## ۴. Pinch

```ts
pinchDistance(): number | null {
  const pts = [...this.pointers.values()];
  if (pts.length < 2) return null;
  return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
}
```

## ۵. Gesture recognizer

```ts
class GestureRecognizer {
  private downTime = 0;
  private downPos = { x: 0, y: 0 };
  onDown(x: number, y: number) { this.downTime = Date.now(); this.downPos = { x, y }; }
  onUp(x: number, y: number): string {
    const dist = Math.hypot(x - this.downPos.x, y - this.downPos.y);
    if (dist > 50) return 'swipe';
    if (Date.now() - this.downTime > 500) return 'long-press';
    return 'tap';
  }
}
```

## ۶. Velocity tracker

```ts
class VelocityTracker {
  private samples: { x: number; y: number; t: number }[] = [];
  add(x: number, y: number) {
    this.samples.push({ x, y, t: performance.now() });
    if (this.samples.length > 5) this.samples.shift();
  }
  velocity() {
    if (this.samples.length < 2) return { x: 0, y: 0 };
    const last = this.samples[this.samples.length - 1];
    const first = this.samples[0];
    const dt = (last.t - first.t) / 1000;
    if (dt <= 0) return { x: 0, y: 0 };
    return { x: (last.x - first.x) / dt, y: (last.y - first.y) / dt };
  }
}
```

## ۷. Interaction manager

```ts
class InteractionManager {
  pointer = createPointerState();
  touches = new TouchTracker();
  gestures = new GestureRecognizer();
  velocity = new VelocityTracker();
  // handlePointerDown/Move/Up methods
}
```

## ۸. R3F integration

```tsx
useEffect(() => {
  const canvas = document.querySelector('canvas');
  const onDown = (e: PointerEvent) => manager.handlePointerDown(e);
  const onMove = (e: PointerEvent) => manager.handlePointerMove(e, canvas!.getBoundingClientRect());
  const onUp = (e: PointerEvent) => manager.handlePointerUp(e);
  canvas?.addEventListener('pointerdown', onDown);
  canvas?.addEventListener('pointermove', onMove);
  canvas?.addEventListener('pointerup', onUp);
  return () => {
    canvas?.removeEventListener('pointerdown', onDown);
    canvas?.removeEventListener('pointermove', onMove);
    canvas?.removeEventListener('pointerup', onUp);
  };
}, []);
```
