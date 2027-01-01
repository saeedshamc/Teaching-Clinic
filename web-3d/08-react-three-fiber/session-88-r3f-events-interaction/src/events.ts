import { describe, it, expect } from 'vitest';

// R3F event system concepts — pointer events on meshes.
// R3F uses raycasting under the hood; we model the event semantics.

interface PointerEvent {
  point: { x: number; y: number; z: number };
  distance: number;
  object: { name: string };
  uv?: { x: number; y: number };
  normal?: { x: number; y: number; z: number };
}

type EventHandler = (e: PointerEvent) => void;

export class EventBus {
  private handlers = new Map<string, EventHandler[]>();

  on(event: string, handler: EventHandler) {
    const list = this.handlers.get(event) ?? [];
    list.push(handler);
    this.handlers.set(event, list);
  }

  off(event: string, handler: EventHandler) {
    const list = this.handlers.get(event) ?? [];
    this.handlers.set(event, list.filter((h) => h !== handler));
  }

  emit(event: string, payload: PointerEvent) {
    (this.handlers.get(event) ?? []).forEach((h) => h(payload));
  }
}

// Raycast hit sorting: closest first.
interface Hit { distance: number; name: string }
export function sortHitsByDistance(hits: Hit[]): Hit[] {
  return [...hits].sort((a, b) => a.distance - b.distance);
}

// Event propagation: stopPropagation stops further handlers.
class PropagationController {
  private stopped = false;
  stop() { this.stopped = true; }
  isStopped() { return this.stopped; }
}

// Hover state tracker.
export class HoverTracker {
  private hovered = new Set<string>();

  enter(id: string) { this.hovered.add(id); }
  leave(id: string) { this.hovered.delete(id); }
  isHovered(id: string): boolean { return this.hovered.has(id); }
  clear() { this.hovered.clear(); }
}

// Drag detection: pointer down → move threshold → drag.
export class DragDetector {
  private start: { x: number; y: number } | null = null;
  private dragging = false;
  private threshold = 5;

  pointerDown(x: number, y: number) {
    this.start = { x, y };
    this.dragging = false;
  }

  pointerMove(x: number, y: number): boolean {
    if (!this.start) return false;
    const dx = x - this.start.x;
    const dy = y - this.start.y;
    const dist = Math.hypot(dx, dy);
    if (!this.dragging && dist > this.threshold) {
      this.dragging = true;
    }
    return this.dragging;
  }

  pointerUp(): boolean {
    const wasDragging = this.dragging;
    this.start = null;
    this.dragging = false;
    return wasDragging;
  }
}

// Cursor style manager for hover feedback.
export function cursorForState(state: 'default' | 'pointer' | 'grab' | 'grabbing'): string {
  return state;
}

// Event priority: click > pointerup > pointerdown.
const EVENT_PRIORITY: Record<string, number> = {
  onClick: 3,
  onPointerUp: 2,
  onPointerDown: 1,
  onPointerOver: 0,
  onPointerOut: 0,
  onPointerMove: 0,
};

export function sortByPriority(events: string[]): string[] {
  return [...events].sort((a, b) => (EVENT_PRIORITY[b] ?? 0) - (EVENT_PRIORITY[a] ?? 0));
}

describe('r3f events interaction', () => {
  it('EventBus handles multiple handlers', () => {
    const bus = new EventBus();
    const calls: string[] = [];
    bus.on('click', () => calls.push('a'));
    bus.on('click', () => calls.push('b'));
    bus.emit('click', { point: { x: 0, y: 0, z: 0 }, distance: 1, object: { name: 'mesh' } });
    expect(calls).toEqual(['a', 'b']);
  });

  it('sortHitsByDistance returns closest first', () => {
    const hits = sortHitsByDistance([
      { distance: 10, name: 'far' },
      { distance: 2, name: 'near' },
      { distance: 5, name: 'mid' },
    ]);
    expect(hits.map((h) => h.name)).toEqual(['near', 'mid', 'far']);
  });

  it('HoverTracker tracks enter/leave', () => {
    const h = new HoverTracker();
    h.enter('mesh1');
    h.enter('mesh2');
    expect(h.isHovered('mesh1')).toBe(true);
    h.leave('mesh1');
    expect(h.isHovered('mesh1')).toBe(false);
    expect(h.isHovered('mesh2')).toBe(true);
  });

  it('DragDetector requires threshold movement', () => {
    const d = new DragDetector();
    d.pointerDown(0, 0);
    expect(d.pointerMove(2, 2)).toBe(false);  // below threshold
    expect(d.pointerMove(10, 10)).toBe(true);  // above threshold
    expect(d.pointerUp()).toBe(true);
  });

  it('DragDetector click is not drag', () => {
    const d = new DragDetector();
    d.pointerDown(0, 0);
    d.pointerMove(2, 2);
    expect(d.pointerUp()).toBe(false);
  });

  it('cursorForState maps states', () => {
    expect(cursorForState('pointer')).toBe('pointer');
    expect(cursorForState('grab')).toBe('grab');
  });

  it('sortByPriority orders click first', () => {
    const sorted = sortByPriority(['onPointerMove', 'onClick', 'onPointerDown']);
    expect(sorted[0]).toBe('onClick');
    expect(sorted).toContain('onPointerMove');
  });
});
