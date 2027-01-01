import { describe, it, expect } from 'vitest';
import { catmullRom, interpolateCamera, lookAtMatrix, cameraShake, orbitCamera, dollyZoom, easeCameraT } from './camera';

describe('camera path animation', () => {
  it('catmullRom interpolates smoothly', () => {
    expect(catmullRom(0, 0, 10, 10, 0)).toBeCloseTo(0);
    expect(catmullRom(0, 0, 10, 10, 0.5)).toBeGreaterThan(0);
    expect(catmullRom(0, 0, 10, 10, 1)).toBeCloseTo(10);
  });

  it('interpolates camera at endpoints', () => {
    const kfs = [
      { position: [0, 0, 0] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number], time: 0 },
      { position: [10, 0, 0] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number], time: 1 },
    ];
    const start = interpolateCamera(kfs, 0);
    expect(start.position[0]).toBeCloseTo(0);
    const end = interpolateCamera(kfs, 1);
    expect(end.position[0]).toBeCloseTo(10);
  });

  it('interpolates camera midpoint', () => {
    const kfs = [
      { position: [0, 0, 0] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number], time: 0 },
      { position: [10, 0, 0] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number], time: 1 },
    ];
    const mid = interpolateCamera(kfs, 0.5);
    expect(mid.position[0]).toBeGreaterThan(3);
    expect(mid.position[0]).toBeLessThan(7);
  });

  it('interpolates fov', () => {
    const kfs = [
      { position: [0, 0, 0] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number], fov: 50, time: 0 },
      { position: [0, 0, 0] as [number, number, number], lookAt: [0, 0, 0] as [number, number, number], fov: 90, time: 1 },
    ];
    const mid = interpolateCamera(kfs, 0.5);
    expect(mid.fov).toBeGreaterThan(50);
    expect(mid.fov).toBeLessThan(90);
  });

  it('lookAtMatrix computes basis vectors', () => {
    const m = lookAtMatrix([0, 0, 0], [0, 0, 1]);
    expect(m.forward[2]).toBeCloseTo(1);  // looking down +z
    expect(Math.abs(m.right[0])).toBeCloseTo(1); // right is ±x (handedness)
    expect(m.up2[1]).toBeCloseTo(1);      // up stays +y
  });

  it('cameraShake adds noise', () => {
    const base: [number, number, number] = [0, 0, 0];
    const shaken = cameraShake(base, 0, 0.1, 10);
    expect(Math.abs(shaken[0])).toBeLessThanOrEqual(0.1);
    expect(Math.abs(shaken[1])).toBeLessThanOrEqual(0.1);
  });

  it('orbitCamera circles target', () => {
    const target: [number, number, number] = [0, 0, 0];
    const cam1 = orbitCamera(target, 5, 0, 2);
    const cam2 = orbitCamera(target, 5, Math.PI / 2, 2);
    expect(cam1.position[0]).toBeCloseTo(5);
    expect(cam2.position[2]).toBeCloseTo(5);
    expect(cam1.position[1]).toBe(2);
    expect(cam1.lookAt).toEqual(target);
  });

  it('dollyZoom keeps subject size', () => {
    const result = dollyZoom(10, 50, 20);
    // Subject should appear same size
    const apparentSize1 = 20 * Math.tan((50 * Math.PI / 180) / 2);
    const apparentSize2 = result.distance * Math.tan((result.fov * Math.PI / 180) / 2);
    expect(apparentSize2).toBeCloseTo(apparentSize1, 1);
  });

  it('easeCameraT eases', () => {
    expect(easeCameraT(0)).toBe(0);
    expect(easeCameraT(1)).toBe(1);
    expect(easeCameraT(0.5)).toBeCloseTo(0.5);
  });
});
