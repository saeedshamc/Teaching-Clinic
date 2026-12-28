import { describe, it, expect } from "vitest";
import { validateUVScript, checkUVQuality, UV_METHODS, UV_MARGINS } from "./uv_helpers";

describe("validateUVScript", () => {
  it("validates UV script", () => {
    const result = validateUVScript();
    expect(result.hasUnwrap).toBe(true);
    expect(result.hasSeams).toBe(true);
    expect(result.hasPack).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
});

describe("UV_METHODS", () => {
  it("has all methods", () => {
    expect(UV_METHODS.smart_project).toBeDefined();
    expect(UV_METHODS.cube_project).toBeDefined();
    expect(UV_METHODS.manual).toBeDefined();
  });
});

describe("checkUVQuality", () => {
  it("passes good UVs", () => {
    const result = checkUVQuality({
      coverage: 0.8,
      islandCount: 10,
      overlapCount: 0,
      minIslandSize: 0.05,
    });
    expect(result.score).toBeGreaterThan(80);
    expect(result.issues).toHaveLength(0);
  });

  it("flags overlaps", () => {
    const result = checkUVQuality({
      coverage: 0.8,
      islandCount: 10,
      overlapCount: 5,
      minIslandSize: 0.05,
    });
    expect(result.score).toBeLessThan(80);
    expect(result.issues.some(i => i.includes("overlap"))).toBe(true);
  });
});

describe("UV_MARGINS", () => {
  it("has margin presets", () => {
    expect(UV_MARGINS.low).toBeLessThan(UV_MARGINS.medium);
    expect(UV_MARGINS.medium).toBeLessThan(UV_MARGINS.high);
  });
});
