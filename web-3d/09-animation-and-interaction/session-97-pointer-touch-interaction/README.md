# جلسهٔ ۹۷ — Pointer & Touch Interaction

## اهداف

- Unified pointer events (mouse, touch, pen).
- Multi-touch tracking (pinch, rotate).
- Gesture recognition (tap, swipe, long-press).
- Velocity tracking برای momentum.

## پیش‌نیاز

جلسهٔ ۹۶ (springs-physics-motion), جلسهٔ ۸۸ (r3f-events-interaction)

## مدت

۱٫۵ ساعت

## تئوری

### Unified Pointer Events

مدرن‌ترین راه: Pointer Events — یک API برای mouse، touch، pen:

```ts
canvas.addEventListener('pointerdown', (e) => {
  console.log(e.pointerType); // 'mouse' | 'touch' | 'pen'
  console.log(e.pointerId);   // unique id for multi-touch
});
```

### Normalize Coordinates

```ts
function normalizeCoords(x: number, y: number, width: number, height: number) {
  return [(x / width) * 2 - 1, -((y / height) * 2 - 1)]; // NDC-like
}
```

### Multi-Touch (Pinch/Rotate)

```ts
class TouchTracker {
  private pointers = new Map<number, PointerState>();

  add(id: number, x: number, y: number) {
    this.pointers.set(id, { x, y, down: true });
  }

  move(id: number, x: number, y: number) {
    const p = this.pointers.get(id);
    if (p) { p.x = x; p.y = y; }
  }

  up(id: number) {
    this.pointers.delete(id);
  }

  get count() { return this.pointers.size; }

  // Pinch distance
  pinchDistance(): number | null {
    const pts = [...this.pointers.values()];
    if (pts.length < 2) return null;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }

  // Pinch angle (rotation)
  pinchAngle(): number | null {
    const pts = [...this.pointers.values()];
    if (pts.length < 2) return null;
    return Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
  }
}
```

### Gesture Recognition

```ts
type Gesture = 'tap' | 'double-tap' | 'long-press' | 'swipe-left' | 'swipe-right' | 'swipe-up' | 'swipe-down';

class GestureRecognizer {
  private downTime = 0;
  private downPos = { x: 0, y: 0 };
  private swipeThreshold = 50;
  private longPressDelay = 500;

  onDown(x: number, y: number) {
    this.downTime = Date.now();
    this.downPos = { x, y };
  }

  onUp(x: number, y: number): Gesture {
    const duration = Date.now() - this.downTime;
    const dx = x - this.downPos.x;
    const dy = y - this.downPos.y;
    const dist = Math.hypot(dx, dy);

    if (dist > this.swipeThreshold) {
      if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'swipe-right' : 'swipe-left';
      return dy > 0 ? 'swipe-down' : 'swipe-up';
    }
    if (duration > this.longPressDelay) return 'long-press';
    return 'tap';
  }
}
```

### Velocity Tracking

```ts
class VelocityTracker {
  private samples: { x: number; y: number; t: number }[] = [];

  add(x: number, y: number) {
    this.samples.push({ x, y, t: performance.now() });
    if (this.samples.length > 5) this.samples.shift();
  }

  velocity() {
    if (this.samples.length < 2) return { x: 0, y: 0 };
    const first = this.samples[0];
    const last = this.samples[this.samples.length - 1];
    const dt = (last.t - first.t) / 1000;
    return { x: (last.x - first.x) / dt, y: (last.y - first.y) / dt };
  }
}
```

### R3F Integration

```tsx
function InteractiveScene() {
  const pointer = useRef(createPointerState());
  const touches = useRef(new TouchTracker());
  const gestures = useRef(new GestureRecognizer());

  useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        touches.current.add(e.pointerId, e.clientX, e.clientY);
      }
      gestures.current.onDown(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      [pointer.current.nx, pointer.current.ny] = normalizeCoords(
        e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height
      );
      pointer.current.x = e.clientX;
      pointer.current.y = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      touches.current.up(e.pointerId);
      const gesture = gestures.current.onUp(e.clientX, e.clientY);
      handleGesture(gesture);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    return () => {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return null;
}
```

## کد مهم

```ts
// Complete interaction system
export class InteractionManager {
  private pointer = createPointerState();
  private touches = new TouchTracker();
  private gestures = new GestureRecognizer();
  private velocity = new VelocityTracker();
  private hover = new HoverTracker();

  handlePointerDown(e: PointerEvent) {
    if (e.pointerType === 'touch') {
      this.touches.add(e.pointerId, e.clientX, e.clientY);
    }
    this.gestures.onDown(e.clientX, e.clientY);
    this.pointer.down = true;
  }

  handlePointerMove(e: PointerEvent, rect: DOMRect) {
    [this.pointer.nx, this.pointer.ny] = normalizeCoords(
      e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height
    );
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.velocity.add(e.clientX, e.clientY);
    if (e.pointerType === 'touch') {
      this.touches.move(e.pointerId, e.clientX, e.clientY, rect.width, rect.height);
    }
  }

  handlePointerUp(e: PointerEvent) {
    this.touches.up(e.pointerId);
    const gesture = this.gestures.onUp(e.clientX, e.clientY);
    this.pointer.down = false;
    return gesture;
  }

  // Get pinch zoom factor
  getPinchZoom(): number {
    return this.touches.pinchDistance() ?? 0;
  }

  // Get swipe velocity for momentum
  getSwipeVelocity() {
    return this.velocity.velocity();
  }
}
```

## اشتباهات رایج

- ❌ Not handling multi-touch → pinch broken.
- ❌ Not normalizing coords → inconsistent across screen sizes.
- ❌ Not tracking velocity → no momentum.
- ❌ Not distinguishing pointer types → touch treated as mouse.
- ❌ Not cleaning up listeners → memory leak.

## Design Notes

- Pointer Events = unified input.
- Multi-touch = pinch/rotate.
- Gestures = high-level actions.
- Velocity = momentum.
- Normalization = consistent coords.

## جمع‌بندی

- Pointer Events = mouse+touch+pen.
- TouchTracker = multi-touch.
- GestureRecognizer = tap/swipe/long-press.
- VelocityTracker = momentum.
- Normalize = NDC coords.

## جلسهٔ بعد

جلسهٔ ۹۸ — Gestures & Drag Controls.

## لینک‌ها

- جلسهٔ ۹۶ — springs-physics-motion
- جلسهٔ ۸۸ — r3f-events-interaction
- جلسهٔ ۹۷ — pointer-touch-interaction
