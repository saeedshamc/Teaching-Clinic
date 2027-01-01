// Pointer & touch interaction system — unified input handling.

export interface PointerState {
  x: number;
  y: number;
  nx: number;   // normalized -1..1
  ny: number;
  down: boolean;
  dragging: boolean;
  pointerType: 'mouse' | 'touch' | 'pen';
  id: number;   // pointerId for multi-touch
}

export function createPointerState(): PointerState {
  return {
    x: 0, y: 0, nx: 0, ny: 0,
    down: false, dragging: false,
    pointerType: 'mouse', id: 0,
  };
}

// Normalize screen coords to -1..1 (NDC-like).
export function normalizeCoords(x: number, y: number, width: number, height: number): [number, number] {
  const nx = (x / width) * 2 - 1;
  const ny = -((y / height) * 2 - 1);
  return [nx === 0 ? 0 : nx, ny === 0 ? 0 : ny];
}

// Multi-touch tracker: manage multiple pointers.
export class TouchTracker {
  private pointers = new Map<number, PointerState>();

  add(id: number, x: number, y: number, type: PointerState['pointerType'] = 'touch') {
    this.pointers.set(id, {
      x, y, nx: 0, ny: 0, down: true, dragging: false, pointerType: type, id,
    });
  }

  move(id: number, x: number, y: number, width: number, height: number) {
    const p = this.pointers.get(id);
    if (!p) return;
    p.x = x; p.y = y;
    [p.nx, p.ny] = normalizeCoords(x, y, width, height);
    p.dragging = true;
  }

  up(id: number) {
    this.pointers.delete(id);
  }

  get count() { return this.pointers.size; }
  get(id: number) { return this.pointers.get(id); }
  get all() { return [...this.pointers.values()]; }

  // Pinch zoom: distance between two pointers.
  pinchDistance(): number | null {
    const pts = this.all;
    if (pts.length < 2) return null;
    const [a, b] = pts;
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  // Pinch center point.
  pinchCenter(): { x: number; y: number } | null {
    const pts = this.all;
    if (pts.length < 2) return null;
    const [a, b] = pts;
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  // Rotation angle between two pointers.
  pinchAngle(): number | null {
    const pts = this.all;
    if (pts.length < 2) return null;
    const [a, b] = pts;
    return Math.atan2(b.y - a.y, b.x - a.x);
  }
}

// Gesture recognizer: tap, double-tap, long-press, swipe.
export type GestureType = 'tap' | 'double-tap' | 'long-press' | 'swipe-left' | 'swipe-right' | 'swipe-up' | 'swipe-down' | 'pinch' | 'none';

export class GestureRecognizer {
  private downTime = 0;
  private downPos = { x: 0, y: 0 };
  private lastTapTime = 0;
  private longPressTimer: ReturnType<typeof setTimeout> | null = null;
  private swipeThreshold = 50; // px
  private longPressDelay = 500; // ms
  private doubleTapDelay = 300; // ms

  onPointerDown(x: number, y: number) {
    this.downTime = Date.now();
    this.downPos = { x, y };
    this.longPressTimer = setTimeout(() => {
      this.longPressTimer = null;
    }, this.longPressDelay);
  }

  onPointerUp(x: number, y: number): GestureType {
    const duration = Date.now() - this.downTime;
    const dx = x - this.downPos.x;
    const dy = y - this.downPos.y;
    const dist = Math.hypot(dx, dy);

    if (this.longPressTimer) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = null;
    }

    // Swipe detection
    if (dist > this.swipeThreshold) {
      if (Math.abs(dx) > Math.abs(dy)) {
        return dx > 0 ? 'swipe-right' : 'swipe-left';
      }
      return dy > 0 ? 'swipe-down' : 'swipe-up';
    }

    // Long press
    if (duration > this.longPressDelay) return 'long-press';

    // Tap / double-tap
    const now = Date.now();
    if (now - this.lastTapTime < this.doubleTapDelay) {
      this.lastTapTime = 0;
      return 'double-tap';
    }
    this.lastTapTime = now;
    return 'tap';
  }

  cancel() {
    if (this.longPressTimer) clearTimeout(this.longPressTimer);
    this.longPressTimer = null;
  }
}

// Velocity tracker for flick/swipe momentum.
export class VelocityTracker {
  private samples: { x: number; y: number; t: number }[] = [];
  private maxSamples = 5;

  add(x: number, y: number) {
    this.samples.push({ x, y, t: performance.now() });
    if (this.samples.length > this.maxSamples) this.samples.shift();
  }

  velocity(): { x: number; y: number } {
    if (this.samples.length < 2) return { x: 0, y: 0 };
    const first = this.samples[0];
    const last = this.samples[this.samples.length - 1];
    const dt = (last.t - first.t) / 1000;
    if (dt <= 0) return { x: 0, y: 0 };
    return {
      x: (last.x - first.x) / dt,
      y: (last.y - first.y) / dt,
    };
  }

  clear() { this.samples = []; }
}

// Hover state for mouse.
export class HoverTracker {
  private hovered = new Set<number>();

  enter(id: number) { this.hovered.add(id); }
  leave(id: number) { this.hovered.delete(id); }
  isHovered(id: number) { return this.hovered.has(id); }
  clear() { this.hovered.clear(); }
}
