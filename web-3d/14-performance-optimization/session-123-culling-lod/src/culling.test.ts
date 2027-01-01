import { describe, it, expect } from 'vitest';
import { sphereVisible, sphereInOrthoBox, isOccluded, pickLod, screenSizePixels, LodHysteresis, type Plane, type Sphere, type Occluder } from './culling.js';

// A single plane x >= 0 (normal +x, d=0): inside means x >= 0.
const planeX: Plane = { nx: 1, ny: 0, nz: 0, d: 0 };

describe('frustum culling', () => {
  it('sphere behind plane is culled', () => {
    expect(sphereVisible({ x: -5, y: 0, z: 0, r: 1 }, [planeX])).toBe(false);
  });
  it('sphere in front is visible', () => {
    expect(sphereVisible({ x: 5, y: 0, z: 0, r: 1 }, [planeX])).toBe(true);
  });
  it('sphere straddling boundary is visible', () => {
    expect(sphereVisible({ x: -0.5, y: 0, z: 0, r: 1 }, [planeX])).toBe(true);
  });
  it('multiple planes all must pass', () => {
    const planes = [planeX, { nx: -1, ny: 0, nz: 0, d: 10 }]; // x>=0 and x<=10
    expect(sphereVisible({ x: 5, y: 0, z: 0, r: 1 }, planes)).toBe(true);
    expect(sphereVisible({ x: 15, y: 0, z: 0, r: 1 }, planes)).toBe(false);
  });
});

describe('ortho box culling', () => {
  const box = { minX: -10, maxX: 10, minY: -10, maxY: 10, minZ: -10, maxZ: 10 };
  it('inside box visible', () => {
    expect(sphereInOrthoBox({ x: 0, y: 0, z: 0, r: 1 }, box)).toBe(true);
  });
  it('outside box culled', () => {
    expect(sphereInOrthoBox({ x: 20, y: 0, z: 0, r: 1 }, box)).toBe(false);
  });
  it('edge overlap counts as visible', () => {
    expect(sphereInOrthoBox({ x: 9.5, y: 0, z: 0, r: 1 }, box)).toBe(true);
  });
});

describe('occlusion culling', () => {
  const cam = { x: 0, y: 0, z: 0 };
  it('object behind occluder is occluded', () => {
    const obj: Sphere = { x: 0, y: 0, z: 100, r: 2 };
    const occluders: Occluder[] = [{ x: 0, y: 0, z: 50, radius: 20 }];
    expect(isOccluded(cam, obj, occluders)).toBe(true);
  });
  it('object off to side is not occluded', () => {
    const obj: Sphere = { x: 100, y: 0, z: 100, r: 2 };
    const occluders: Occluder[] = [{ x: 0, y: 0, z: 50, radius: 5 }];
    expect(isOccluded(cam, obj, occluders)).toBe(false);
  });
  it('occluder behind object does not occlude', () => {
    const obj: Sphere = { x: 0, y: 0, z: 50, r: 2 };
    const occluders: Occluder[] = [{ x: 0, y: 0, z: 200, radius: 50 }];
    expect(isOccluded(cam, obj, occluders)).toBe(false);
  });
  it('no occluders = not occluded', () => {
    expect(isOccluded(cam, { x: 0, y: 0, z: 100, r: 1 }, [])).toBe(false);
  });
});

describe('LOD selection', () => {
  const levels = [
    { maxDistance: 10, detail: 3 },
    { maxDistance: 50, detail: 2 },
    { maxDistance: Infinity, detail: 1 },
  ];
  it('picks nearest level', () => {
    expect(pickLod(5, levels)).toBe(0);
    expect(pickLod(30, levels)).toBe(1);
    expect(pickLod(100, levels)).toBe(2);
  });
  it('boundary picks closer level', () => {
    expect(pickLod(10, levels)).toBe(0);
    expect(pickLod(10.01, levels)).toBe(1);
  });
});

describe('screen size', () => {
  it('larger distance = smaller pixels', () => {
    const near = screenSizePixels(1, 10, 60, 800);
    const far = screenSizePixels(1, 100, 60, 800);
    expect(near).toBeGreaterThan(far);
  });
  it('wider fov = smaller pixels', () => {
    const narrow = screenSizePixels(1, 10, 30, 800);
    const wide = screenSizePixels(1, 10, 90, 800);
    expect(narrow).toBeGreaterThan(wide);
  });
});

describe('LOD hysteresis', () => {
  const levels = [
    { maxDistance: 10, detail: 2 },
    { maxDistance: 50, detail: 1 },
  ];
  it('does not flicker at boundary', () => {
    const lod = new LodHysteresis(levels, 0.2);
    expect(lod.update(5)).toBe(0);   // level 0
    expect(lod.update(10.5)).toBe(0); // near boundary 10, stay 0
    expect(lod.update(12)).toBe(1);   // clearly past boundary+margin → switch
    expect(lod.update(9)).toBe(1);    // near boundary again → stay 1 (hysteresis)
    expect(lod.update(7)).toBe(0);    // clearly below boundary-margin → switch down
  });
});
