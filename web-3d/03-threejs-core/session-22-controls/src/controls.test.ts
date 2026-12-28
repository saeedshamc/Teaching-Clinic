import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { easeOutCubic, lerpVectors } from "./controls-math";

describe("easeOutCubic", () => {
  it("returns 0 at t=0", () => expect(easeOutCubic(0)).toBe(0));
  it("returns 1 at t=1", () => expect(easeOutCubic(1)).toBe(1));
  it("eases out (fast start)", () => {
    expect(easeOutCubic(0.5)).toBeGreaterThan(0.5);
  });
});

describe("lerpVectors", () => {
  it("interpolates correctly", () => {
    const a = new THREE.Vector3(0, 0, 0);
    const b = new THREE.Vector3(10, 20, 30);
    const result = lerpVectors(a, b, 0.5);
    expect(result.x).toBe(5);
    expect(result.y).toBe(10);
    expect(result.z).toBe(15);
  });
});
