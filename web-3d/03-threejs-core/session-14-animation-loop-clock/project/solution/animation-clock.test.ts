import { describe, it, expect, vi } from "vitest";
import { GameClock, FixedUpdate } from "./animation-clock";

describe("GameClock", () => {
  it("returns positive delta", () => {
    const c = new GameClock();
    c.getDelta(); // init
    const d = c.getDelta();
    expect(d).toBeGreaterThanOrEqual(0);
  });

  it("pause returns zero delta", () => {
    const c = new GameClock();
    c.getDelta();
    c.pause();
    expect(c.getDelta()).toBe(0);
  });

  it("tracks average FPS", () => {
    const c = new GameClock();
    // Simulate 60fps for 10 frames
    for (let i = 0; i < 10; i++) {
      vi.spyOn(c["clock"], "getDelta").mockReturnValueOnce(1 / 60);
      c.getDelta();
    }
    expect(c.averageFPS).toBeGreaterThan(50);
  });
});

describe("FixedUpdate", () => {
  it("returns steps based on elapsed time", () => {
    const f = new FixedUpdate(1 / 60);
    f.update(0);
    const steps = f.update(100); // 100ms → ~6 steps
    expect(steps).toBeGreaterThanOrEqual(5);
  });

  it("caps at maxSteps", () => {
    const f = new FixedUpdate(1 / 60, 3);
    f.update(0);
    expect(f.update(1000)).toBeLessThanOrEqual(3);
  });
});
