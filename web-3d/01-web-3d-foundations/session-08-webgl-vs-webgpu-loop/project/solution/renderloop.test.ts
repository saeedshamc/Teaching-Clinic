import { describe, it, expect } from "vitest";
import {
  AnimationClock, FixedTimestepLoop,
  chooseRenderer, BACKEND_COMPARISON,
} from "./renderloop";

describe("AnimationClock", () => {
  it("computes delta time", () => {
    const clock = new AnimationClock(60);
    clock.tick(0);
    const { delta } = clock.tick(16.67);
    expect(delta).toBeCloseTo(0.01667, 3);
  });

  it("first tick returns zero delta", () => {
    const clock = new AnimationClock(60);
    const { delta } = clock.tick(1000);
    expect(delta).toBe(0);
  });

  it("clamps large deltas", () => {
    const clock = new AnimationClock(60);
    clock.tick(0);
    const { delta } = clock.tick(500); // 500ms gap
    expect(delta).toBeLessThanOrEqual(0.1);
  });

  it("tracks FPS", () => {
    const clock = new AnimationClock(60);
    clock.tick(0);
    for (let i = 1; i <= 60; i++) {
      clock.tick(i * 16.67);
    }
    expect(clock.stats.fps).toBeGreaterThan(50);
    expect(clock.stats.totalFrames).toBe(60);
  });
});

describe("FixedTimestepLoop", () => {
  it("returns correct number of steps", () => {
    const loop = new FixedTimestepLoop(1 / 60);
    loop.step(0);
    // 100ms elapsed → should return ~6 steps
    const steps = loop.step(100);
    expect(steps).toBeGreaterThanOrEqual(5);
    expect(steps).toBeLessThanOrEqual(6);
  });

  it("caps at maxSteps", () => {
    const loop = new FixedTimestepLoop(1 / 60, 3);
    loop.step(0);
    const steps = loop.step(1000); // 1 second
    expect(steps).toBeLessThanOrEqual(3);
  });

  it("handles first frame", () => {
    const loop = new FixedTimestepLoop(1 / 60);
    const steps = loop.step(500);
    expect(steps).toBe(0);
  });
});

describe("chooseRenderer", () => {
  it("prefers webgpu when available", () => {
    expect(chooseRenderer(true, true, true)).toBe("webgpu");
  });
  it("falls back to webgl", () => {
    expect(chooseRenderer(true, true, false)).toBe("webgl");
    expect(chooseRenderer(false, true, true)).toBe("webgl");
  });
  it("returns none when nothing available", () => {
    expect(chooseRenderer(true, false, false)).toBe("none");
  });
});

describe("BACKEND_COMPARISON", () => {
  it("webgl has no compute shaders", () => {
    expect(BACKEND_COMPARISON.webgl.computeShaders).toBe(false);
  });
  it("webgpu has compute shaders", () => {
    expect(BACKEND_COMPARISON.webgpu.computeShaders).toBe(true);
  });
});
