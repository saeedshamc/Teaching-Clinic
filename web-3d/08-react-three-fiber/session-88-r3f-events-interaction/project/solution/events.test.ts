import { describe, it, expect } from 'vitest';
import { EventBus, sortHitsByDistance, HoverTracker, DragDetector, sortByPriority } from './events';

describe('r3f events', () => {
  it('EventBus emits', () => {
    const bus = new EventBus();
    let fired = 0;
    bus.on('x', () => fired++);
    bus.emit('x', { point: { x: 0, y: 0, z: 0 }, distance: 0, object: { name: 'm' } });
    expect(fired).toBe(1);
  });
  it('sorts hits', () => {
    expect(sortHitsByDistance([{ distance: 5, name: 'b' }, { distance: 1, name: 'a' }])[0].name).toBe('a');
  });
  it('hover tracker', () => {
    const h = new HoverTracker();
    h.enter('a');
    expect(h.isHovered('a')).toBe(true);
    h.leave('a');
    expect(h.isHovered('a')).toBe(false);
  });
  it('drag detector', () => {
    const d = new DragDetector();
    d.pointerDown(0, 0);
    d.pointerMove(10, 0);
    expect(d.pointerUp()).toBe(true);
  });
  it('priority sort', () => {
    expect(sortByPriority(['onPointerMove', 'onClick'])[0]).toBe('onClick');
  });
});
