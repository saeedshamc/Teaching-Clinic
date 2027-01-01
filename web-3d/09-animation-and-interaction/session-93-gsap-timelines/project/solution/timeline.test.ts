import { describe, it, expect } from 'vitest';
import { Timeline, Eases, sequence } from './timeline';

describe('gsap timelines', () => {
  it('eases work', () => {
    expect(Eases.none(0.5)).toBe(0.5);
    expect(Eases.power2(0.5)).toBe(0.25);
    expect(Eases.bounce(0)).toBe(0);
    expect(Eases.bounce(1)).toBeGreaterThan(0.9);
    expect(Eases.back(0)).toBeCloseTo(0);
    expect(Eases.elastic(1)).toBeCloseTo(1, 1);
  });

  it('timeline plays tweens', () => {
    const obj = { x: 0 };
    const tl = new Timeline().play();
    tl.to(obj, { x: 10 }, { duration: 1, ease: 'none' });
    tl.update(0.5);
    expect(obj.x).toBeCloseTo(5);
    tl.update(0.5);
    expect(obj.x).toBeCloseTo(10);
  });

  it('timeline respects delay', () => {
    const obj = { x: 0 };
    const tl = new Timeline().play();
    tl.to(obj, { x: 10 }, { duration: 1, delay: 0.5, ease: 'none' });
    tl.update(0.25);
    expect(obj.x).toBe(0); // still in delay
    tl.update(0.5);
    expect(obj.x).toBeGreaterThan(0);
  });

  it('timeline fires callbacks', () => {
    let fired = false;
    const tl = new Timeline().play();
    tl.call(() => { fired = true; }, 0.5);
    tl.update(0.4);
    expect(fired).toBe(false);
    tl.update(0.2);
    expect(fired).toBe(true);
  });

  it('timeline labels work', () => {
    const tl = new Timeline();
    tl.addLabel('start');
    tl.to({}, { x: 1 }, { duration: 1, at: 'start' });
    expect(tl.duration()).toBe(1);
  });

  it('sequence chains tweens', () => {
    const a = { x: 0 }, b = { y: 0 };
    const tl = sequence([
      { target: a, to: { x: 10 }, duration: 1, ease: 'none' },
      { target: b, to: { y: 20 }, duration: 1, ease: 'none' },
    ]);
    tl.play();
    tl.update(0.5);
    expect(a.x).toBeCloseTo(5);
    expect(b.y).toBe(0); // not started yet
    tl.update(1.0);
    expect(a.x).toBeCloseTo(10);
    expect(b.y).toBeCloseTo(10);
  });

  it('timeline pause/seek', () => {
    const obj = { x: 0 };
    const tl = new Timeline().play();
    tl.to(obj, { x: 10 }, { duration: 1, ease: 'none' });
    tl.update(0.5);
    tl.pause();
    const frozen = obj.x;
    tl.update(0.5);
    expect(obj.x).toBe(frozen); // paused
    tl.seek(0);
    tl.play();
    tl.update(0.5);
    expect(obj.x).toBeCloseTo(5);
  });

  it('multiple tweens on same target', () => {
    const obj = { x: 0, y: 0 };
    const tl = new Timeline().play();
    tl.to(obj, { x: 10 }, { duration: 1, ease: 'none' });
    tl.to(obj, { y: 20 }, { duration: 1, ease: 'none', at: 0.5 });
    tl.update(1.0);
    expect(obj.x).toBeCloseTo(10);
    expect(obj.y).toBeCloseTo(10); // halfway through second tween
  });

  it('kill resets timeline', () => {
    const obj = { x: 0 };
    const tl = new Timeline().play();
    tl.to(obj, { x: 10 }, { duration: 1 });
    tl.update(0.5);
    tl.kill();
    expect(tl.tweenCount).toBe(0);
    expect(tl.isPlaying()).toBe(false);
  });
});
