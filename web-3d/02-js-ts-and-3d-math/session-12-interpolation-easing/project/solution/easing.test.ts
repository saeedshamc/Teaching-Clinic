import { describe, it, expect } from "vitest";
import { lerp, inverseLerp, remap, smoothstep, clamp01, easing, Spring } from "./easing";

describe("lerp", () => {
  it("interpolates correctly", () => {
    expect(lerp(0, 10, 0.5)).toBe(5);
    expect(lerp(0, 10, 0)).toBe(0);
    expect(lerp(0, 10, 1)).toBe(10);
  });
  it("works with negative values", () => {
    expect(lerp(-5, 5, 0.5)).toBe(0);
  });
});

describe("inverseLerp", () => {
  it("finds t", () => {
    expect(inverseLerp(0, 10, 5)).toBe(0.5);
    expect(inverseLerp(0, 10, 0)).toBe(0);
  });
  it("handles zero range", () => {
    expect(inverseLerp(5, 5, 5)).toBe(0);
  });
});

describe("remap", () => {
  it("maps range", () => {
    expect(remap(5, 0, 10, 0, 100)).toBe(50);
    expect(remap(0, 0, 10, 100, 200)).toBe(100);
  });
});

describe("smoothstep", () => {
  it("endpoints are 0 and 1", () => {
    expect(smoothstep(0)).toBe(0);
    expect(smoothstep(1)).toBe(1);
  });
  it("midpoint is 0.5", () => {
    expect(smoothstep(0.5)).toBeCloseTo(0.5);
  });
  it("clamps out of range", () => {
    expect(smoothstep(-1)).toBe(0);
    expect(smoothstep(2)).toBe(1);
  });
});

describe("easing functions", () => {
  it("all easings return 0 at t=0 and 1 at t=1", () => {
    for (const [name, fn] of Object.entries(easing)) {
      expect(fn(0), name).toBeCloseTo(0, 5);
      expect(fn(1), name).toBeCloseTo(1, 5);
    }
  });

  it("easeInQuad starts slow", () => {
    expect(easing.easeInQuad(0.5)).toBeLessThan(0.5);
  });
  it("easeOutQuad starts fast", () => {
    expect(easing.easeOutQuad(0.5)).toBeGreaterThan(0.5);
  });
  it("easeInOutQuad is symmetric", () => {
    expect(easing.easeInOutQuad(0.25)).toBeCloseTo(1 - easing.easeInOutQuad(0.75), 5);
  });
});

describe("Spring", () => {
  it("settles to target", () => {
    const spring = new Spring(100, 0, 170, 26);
    for (let i = 0; i < 500; i++) spring.update(1 / 60);
    expect(spring.isSettled).toBe(true);
    expect(spring.value).toBeCloseTo(100, 1);
  });

  it("doesn't overshoot with high damping", () => {
    const spring = new Spring(10, 0, 100, 50);
    let maxVal = 0;
    for (let i = 0; i < 300; i++) {
      const v = spring.update(1 / 60);
      maxVal = Math.max(maxVal, v);
    }
    expect(maxVal).toBeLessThanOrEqual(10.5);
  });

  it("can overshoot with low damping", () => {
    const spring = new Spring(10, 0, 200, 5);
    let maxVal = 0;
    for (let i = 0; i < 200; i++) {
      maxVal = Math.max(maxVal, spring.update(1 / 60));
    }
    expect(maxVal).toBeGreaterThan(10.5);
  });

  it("snap resets instantly", () => {
    const spring = new Spring(50, 0);
    spring.update(0.1);
    spring.snap();
    expect(spring.value).toBe(50);
    expect(spring.isSettled).toBe(true);
  });
});
