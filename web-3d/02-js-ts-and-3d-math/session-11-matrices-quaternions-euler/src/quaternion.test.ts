import { describe, it, expect } from "vitest";
import { Quaternion, hasGimbalLock } from "./quaternion";

describe("Quaternion.fromAxisAngle", () => {
  it("identity for zero angle", () => {
    const q = Quaternion.fromAxisAngle(0, 1, 0, 0);
    expect(q.w).toBeCloseTo(1);
    expect(q.y).toBeCloseTo(0);
  });

  it("90° around Y", () => {
    const q = Quaternion.fromAxisAngle(0, 1, 0, Math.PI / 2);
    expect(q.y).toBeCloseTo(Math.sin(Math.PI / 4));
    expect(q.w).toBeCloseTo(Math.cos(Math.PI / 4));
  });
});

describe("Quaternion.fromEuler / toEuler", () => {
  it("roundtrips simple rotation", () => {
    const e = { x: 0, y: Math.PI / 4, z: 0 };
    const q = Quaternion.fromEuler(e);
    const back = q.toEuler();
    expect(back.y).toBeCloseTo(Math.PI / 4, 3);
  });

  it("identity euler → identity quaternion", () => {
    const q = Quaternion.fromEuler({ x: 0, y: 0, z: 0 });
    expect(q.w).toBeCloseTo(1);
    expect(q.x).toBeCloseTo(0);
    expect(q.y).toBeCloseTo(0);
    expect(q.z).toBeCloseTo(0);
  });
});

describe("Quaternion.rotateVector", () => {
  it("rotates vector correctly", () => {
    // 90° around Y: (1,0,0) → (0,0,-1)
    const q = Quaternion.fromAxisAngle(0, 1, 0, Math.PI / 2);
    const [x, y, z] = q.rotateVector(1, 0, 0);
    expect(x).toBeCloseTo(0, 3);
    expect(y).toBeCloseTo(0, 3);
    expect(z).toBeCloseTo(-1, 3);
  });

  it("identity rotation preserves vector", () => {
    const q = Quaternion.identity();
    const [x, y, z] = q.rotateVector(1, 2, 3);
    expect(x).toBeCloseTo(1);
    expect(y).toBeCloseTo(2);
    expect(z).toBeCloseTo(3);
  });
});

describe("Quaternion.slerp", () => {
  it("midpoint is halfway", () => {
    const a = Quaternion.identity();
    const b = Quaternion.fromAxisAngle(0, 1, 0, Math.PI / 2);
    const mid = Quaternion.slerp(a, b, 0.5);
    // Should be ~45° around Y
    expect(mid.y).toBeCloseTo(Math.sin(Math.PI / 8), 2);
    expect(mid.w).toBeCloseTo(Math.cos(Math.PI / 8), 2);
  });

  it("endpoints return exact values", () => {
    const a = Quaternion.identity();
    const b = Quaternion.fromAxisAngle(0, 1, 0, Math.PI);
    expect(Quaternion.slerp(a, b, 0).w).toBeCloseTo(1);
    expect(Quaternion.slerp(a, b, 1).y).toBeCloseTo(1, 2);
  });

  it("takes shorter path when dot < 0", () => {
    const a = Quaternion.identity();
    const b = new Quaternion(0, 0, 0, -1); // same rotation as identity, opposite sign
    const mid = Quaternion.slerp(a, b, 0.5);
    // Should stay near identity, not flip
    expect(Math.abs(mid.w)).toBeGreaterThan(0.9);
  });
});

describe("hasGimbalLock", () => {
  it("detects gimbal lock at 90° pitch", () => {
    expect(hasGimbalLock({ x: Math.PI / 2, y: 0, z: 0 })).toBe(true);
  });
  it("no lock at 45°", () => {
    expect(hasGimbalLock({ x: Math.PI / 4, y: 0, z: 0 })).toBe(false);
  });
});
