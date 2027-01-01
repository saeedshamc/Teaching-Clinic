import { describe, it, expect } from 'vitest';
import {
  createDragState, dragStart, dragMove, dragEnd, applyConstraint,
  dragRotate, dragZoom, snapToGrid, DragInertia,
  createOrbitState, orbitUpdate, orbitPosition,
} from './drag';

describe('gestures drag', () => {
  it('drag state lifecycle', () => {
    const s = createDragState();
    expect(s.active).toBe(false);
    dragStart(s, 0, 0);
    expect(s.active).toBe(true);
    dragMove(s, 10, 20);
    expect(s.deltaX).toBe(10);
    expect(s.deltaY).toBe(20);
    dragEnd(s);
    expect(s.active).toBe(false);
  });

  it('drag move without start does nothing', () => {
    const s = createDragState();
    dragMove(s, 10, 10);
    expect(s.deltaX).toBe(0);
  });

  it('constraint x locks y', () => {
    const s = createDragState();
    s.constraint = 'x';
    dragStart(s, 0, 0);
    dragMove(s, 10, 20);
    const c = applyConstraint(s);
    expect(c.x).toBe(10);
    expect(c.y).toBe(0);
  });

  it('constraint y locks x', () => {
    const s = createDragState();
    s.constraint = 'y';
    dragStart(s, 0, 0);
    dragMove(s, 10, 20);
    const c = applyConstraint(s);
    expect(c.x).toBe(0);
    expect(c.y).toBe(20);
  });

  it('dragRotate rotates object', () => {
    const s = createDragState();
    dragStart(s, 0, 0);
    dragMove(s, 100, 50);
    const rot = dragRotate({ x: 0, y: 0 }, s, 0.01);
    expect(rot.x).toBeCloseTo(0.5);
    expect(rot.y).toBeCloseTo(1);
  });

  it('dragZoom clamps', () => {
    expect(dragZoom(5, 1, 1, 10)).toBe(6);
    expect(dragZoom(5, -10, 1, 10)).toBe(1);
    expect(dragZoom(5, 100, 1, 10)).toBe(10);
  });

  it('snapToGrid rounds', () => {
    expect(snapToGrid(3.7, 1)).toBe(4);
    expect(snapToGrid(3.2, 0.5)).toBe(3);
    expect(snapToGrid(7, 5)).toBe(5);
  });

  it('DragInertia applies momentum', () => {
    const inertia = new DragInertia();
    inertia.update(0, 0);
    // Simulate fast movement
    for (let i = 0; i < 10; i++) {
      inertia.update(i * 10, 0);
    }
    const move = inertia.applyInertia(16);
    expect(Math.abs(move.x)).toBeGreaterThan(0);
  });

  it('orbit state updates', () => {
    const s = createOrbitState();
    orbitUpdate(s, 0.5, 0.1, -1);
    expect(s.theta).toBeCloseTo(0.5);
    expect(s.phi).toBeCloseTo(Math.PI / 4 + 0.1);
    expect(s.radius).toBe(4);
  });

  it('orbit clamps phi and radius', () => {
    const s = createOrbitState();
    orbitUpdate(s, 0, 10, -100);
    expect(s.phi).toBeLessThan(Math.PI);
    expect(s.radius).toBe(1);
  });

  it('orbitPosition computes camera pos', () => {
    const s = createOrbitState();
    s.theta = 0; s.phi = Math.PI / 2; s.radius = 5;
    const pos = orbitPosition(s);
    expect(pos.x).toBeCloseTo(5);
    expect(pos.y).toBeCloseTo(0);
    expect(pos.z).toBeCloseTo(0);
  });
});
