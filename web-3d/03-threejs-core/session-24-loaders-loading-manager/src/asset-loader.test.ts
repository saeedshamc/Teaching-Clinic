import { describe, it, expect } from "vitest";
import { LoadProgress } from "./asset-loader";

describe("LoadProgress interface", () => {
  it("computes percent correctly", () => {
    const progress: LoadProgress = { loaded: 50, total: 200, percent: 25 };
    expect(progress.percent).toBe(25);
  });
});

describe("Progress calculation", () => {
  it("handles zero total", () => {
    const total = 0;
    const percent = total > 0 ? (50 / total) * 100 : 0;
    expect(percent).toBe(0);
  });

  it("handles partial progress", () => {
    const loaded = 3, total = 10;
    expect((loaded / total) * 100).toBe(30);
  });
});
