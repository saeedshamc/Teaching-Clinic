import { describe, it, expect } from 'vitest';
import {
  createScrollState, updateScrollState, scrollProgress, scrollMap,
  interpolateCameraPath, currentSceneIndex, sceneOpacity, scrollEases, ScrollSmoother,
} from './scroll';

describe('scroll-driven 3d', () => {
  it('computes scroll progress', () => {
    const s = createScrollState();
    updateScrollState(s, 500, 2000, 500);
    expect(s.progress).toBeCloseTo(500 / 1500);
  });

  it('progress clamps 0..1', () => {
    const s = createScrollState();
    updateScrollState(s, 9999, 2000, 500);
    expect(s.progress).toBe(1);
    updateScrollState(s, -100, 2000, 500);
    expect(s.progress).toBe(0);
  });

  it('zero scroll height returns 0', () => {
    const s = createScrollState();
    updateScrollState(s, 0, 0, 500);
    expect(s.progress).toBe(0);
  });

  it('scrollMap interpolates with easing', () => {
    expect(scrollMap(0.5, 0, 1, 0, 10)).toBe(5);
    expect(scrollMap(0.5, 0, 1, 0, 10, scrollEases.easeIn)).toBeCloseTo(1.25); // t^3 = 0.125
    expect(scrollMap(2, 0, 1, 0, 10)).toBe(10); // clamped
  });

  it('interpolates camera path', () => {
    const kf = [
      { scroll: 0, position: [0, 0, 0] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number] },
      { scroll: 1, position: [10, 5, -5] as [number, number, number], lookAt: [0, 1, 0] as [number, number, number] },
    ];
    const mid = interpolateCameraPath(kf, 0.5);
    expect(mid.position[0]).toBeCloseTo(5);
    expect(mid.position[1]).toBeCloseTo(2.5);
    expect(mid.lookAt[1]).toBeCloseTo(0.5);
  });

  it('camera path clamps at ends', () => {
    const kf = [
      { scroll: 0.2, position: [1, 1, 1] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number] },
      { scroll: 0.8, position: [9, 9, 9] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number] },
    ];
    expect(interpolateCameraPath(kf, 0).position[0]).toBe(1);
    expect(interpolateCameraPath(kf, 1).position[0]).toBe(9);
  });

  it('finds current scene index', () => {
    const scenes = [
      { scene: 0, startScroll: 0, endScroll: 0.3 },
      { scene: 1, startScroll: 0.3, endScroll: 0.7 },
      { scene: 2, startScroll: 0.7, endScroll: 1 },
    ];
    expect(currentSceneIndex(scenes, 0.1)).toBe(0);
    expect(currentSceneIndex(scenes, 0.5)).toBe(1);
    expect(currentSceneIndex(scenes, 0.9)).toBe(2);
  });

  it('scene opacity fades in/out', () => {
    const scenes = [{ scene: 0, startScroll: 0, endScroll: 1 }];
    expect(sceneOpacity(scenes, 0.25, 0)).toBeCloseTo(0.5);
    expect(sceneOpacity(scenes, 0.75, 0)).toBeCloseTo(0.5);
    expect(sceneOpacity(scenes, 0.5, 0)).toBeCloseTo(1);
    expect(sceneOpacity(scenes, 0, 0)).toBe(0);
  });

  it('scroll smoother lerps', () => {
    const s = new ScrollSmoother();
    s.setTarget(1);
    const v1 = s.update(0.016);
    expect(v1).toBeGreaterThan(0);
    expect(v1).toBeLessThan(1);
    for (let i = 0; i < 100; i++) s.update(0.016);
    expect(s.value).toBeCloseTo(1, 1);
  });
});
