import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createPointerState, normalizeCoords, TouchTracker, GestureRecognizer, VelocityTracker, HoverTracker } from './pointer';

describe('pointer touch interaction', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  it('creates pointer state', () => {
    const p = createPointerState();
    expect(p.x).toBe(0);
    expect(p.down).toBe(false);
    expect(p.pointerType).toBe('mouse');
  });

  it('normalizes coords to -1..1', () => {
    expect(normalizeCoords(0, 0, 100, 100)).toEqual([-1, 1]);
    expect(normalizeCoords(50, 50, 100, 100)).toEqual([0, 0]);
    expect(normalizeCoords(100, 100, 100, 100)).toEqual([1, -1]);
  });

  it('TouchTracker manages multiple pointers', () => {
    const t = new TouchTracker();
    t.add(1, 10, 10);
    t.add(2, 20, 20);
    expect(t.count).toBe(2);
    t.move(1, 15, 15, 100, 100);
    expect(t.get(1)?.x).toBe(15);
    expect(t.get(1)?.dragging).toBe(true);
    t.up(1);
    expect(t.count).toBe(1);
  });

  it('pinch distance and center', () => {
    const t = new TouchTracker();
    t.add(1, 0, 0);
    t.add(2, 10, 0);
    expect(t.pinchDistance()).toBe(10);
    expect(t.pinchCenter()).toEqual({ x: 5, y: 0 });
    expect(t.pinchAngle()).toBe(0);
  });

  it('pinch returns null for single touch', () => {
    const t = new TouchTracker();
    t.add(1, 0, 0);
    expect(t.pinchDistance()).toBeNull();
  });

  it('gesture: tap', () => {
    const g = new GestureRecognizer();
    g.onPointerDown(100, 100);
    vi.advanceTimersByTime(50);
    expect(g.onPointerUp(100, 100)).toBe('tap');
  });

  it('gesture: swipe', () => {
    const g = new GestureRecognizer();
    g.onPointerDown(100, 100);
    vi.advanceTimersByTime(100);
    expect(g.onPointerUp(200, 100)).toBe('swipe-right');
    g.onPointerDown(100, 100);
    vi.advanceTimersByTime(100);
    expect(g.onPointerUp(100, 200)).toBe('swipe-down');
  });

  it('gesture: long press', () => {
    const g = new GestureRecognizer();
    g.onPointerDown(100, 100);
    vi.advanceTimersByTime(600);
    expect(g.onPointerUp(100, 100)).toBe('long-press');
  });

  it('gesture: double tap', () => {
    const g = new GestureRecognizer();
    g.onPointerDown(100, 100);
    vi.advanceTimersByTime(50);
    g.onPointerUp(100, 100);
    vi.advanceTimersByTime(100);
    g.onPointerDown(100, 100);
    vi.advanceTimersByTime(50);
    expect(g.onPointerUp(100, 100)).toBe('double-tap');
  });

  it('VelocityTracker computes velocity', () => {
    const v = new VelocityTracker();
    v.add(0, 0);
    vi.advanceTimersByTime(100);
    v.add(100, 0);
    const vel = v.velocity();
    expect(vel.x).toBeGreaterThan(0);
    expect(vel.y).toBe(0);
  });

  it('HoverTracker tracks hover', () => {
    const h = new HoverTracker();
    h.enter(1);
    expect(h.isHovered(1)).toBe(true);
    h.leave(1);
    expect(h.isHovered(1)).toBe(false);
  });
});
