import { describe, it, expect } from "vitest";
import {
  perspectiveMatrix, orthographicMatrix, projectToNDC,
  lookAtMatrix, multiplyMat4, transformPoint,
} from "./camera";

describe("perspectiveMatrix", () => {
  it("produces valid matrix", () => {
    const m = perspectiveMatrix({ fov: 60, aspect: 1.5, near: 0.1, far: 100 });
    expect(m).toHaveLength(16);
    expect(m[15]).toBe(0); // perspective has w=0 in last row... actually m[15]=0
    expect(m[11]).toBe(-1); // w = -z
  });
});

describe("orthographicMatrix", () => {
  it("produces valid matrix", () => {
    const m = orthographicMatrix({ left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 100 });
    expect(m).toHaveLength(16);
    expect(m[15]).toBe(1); // ortho has w=1
  });
});

describe("projectToNDC", () => {
  const proj = perspectiveMatrix({ fov: 60, aspect: 1, near: 0.1, far: 100 });

  it("center point projects to NDC center", () => {
    // Point on camera axis at z=5 (in front of camera at origin looking down -Z)
    // For perspective, point (0,0,-5) in view space
    const result = projectToNDC(proj, [0, 0, -5]);
    expect(result.x).toBeCloseTo(0, 5);
    expect(result.y).toBeCloseTo(0, 5);
    expect(result.inside).toBe(true);
  });

  it("point behind camera is outside", () => {
    const result = projectToNDC(proj, [0, 0, 5]); // behind camera
    expect(result.inside).toBe(false);
  });

  it("far point is at edge of frustum", () => {
    const result = projectToNDC(proj, [0, 0, -100]);
    expect(result.z).toBeCloseTo(1, 3); // far plane → z=1 in NDC
  });

  it("near point is at near plane", () => {
    const result = projectToNDC(proj, [0, 0, -0.1]);
    expect(result.z).toBeCloseTo(-1, 3); // near plane → z=-1
  });
});

describe("lookAtMatrix", () => {
  it("camera at origin looking down -Z", () => {
    const m = lookAtMatrix([0, 0, 5], [0, 0, 0], [0, 1, 0]);
    // Transform point at target → should be at origin in view space
    const [x, y, z, w] = transformPoint(m, 0, 0, 0);
    expect(x).toBeCloseTo(0, 5);
    expect(y).toBeCloseTo(0, 5);
    expect(z).toBeCloseTo(-5, 5); // -Z forward
  });

  it("identity when eye=target-offset along -Z", () => {
    const m = lookAtMatrix([0, 0, 5], [0, 0, 0]);
    const [x, y, z] = transformPoint(m, 0, 0, 0);
    expect(z).toBeCloseTo(-5, 4);
  });
});

describe("multiplyMat4", () => {
  it("identity multiplication", () => {
    const identity = [
      1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1
    ];
    const m = perspectiveMatrix({ fov: 60, aspect: 1, near: 0.1, far: 100 });
    const result = multiplyMat4(identity, m);
    expect(result).toEqual(m);
  });

  it("projection * view transform", () => {
    const view = lookAtMatrix([0, 0, 5], [0, 0, 0]);
    const proj = perspectiveMatrix({ fov: 60, aspect: 1, nearest: 0.1, far: 100 } as any);
    const mvp = multiplyMat4(proj, view);
    // Point at origin (target) should project to NDC center
    const [cx, cy, cz, cw] = transformPoint(mvp, 0, 0, 0);
    expect(cx / cw).toBeCloseTo(0, 4);
    expect(cy / cw).toBeCloseTo(0, 4);
  });
});
