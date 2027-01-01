import { describe, it, expect } from "vitest";
import { checkerboardJS, stripesJS, gradientJS, PROCEDURAL_TEXTURES, generateProceduralShader } from "./procedural";

describe("checkerboardJS", () => {
  it("returns 0 or 1", () => {
    expect(checkerboardJS(0.1, 0.1, 10)).toBeGreaterThanOrEqual(0);
    expect(checkerboardJS(0.1, 0.1, 10)).toBeLessThanOrEqual(1);
  });

  it("alternates pattern", () => {
    const a = checkerboardJS(0.0, 0.0, 10);
    const b = checkerboardJS(0.06, 0.0, 10);
    // Different positions should give different values
    expect(a).not.toBe(b);
  });
});

describe("stripesJS", () => {
  it("returns 0 or 1", () => {
    const v = stripesJS(0.5, 0.5, 10, 0);
    expect(v === 0 || v === 1).toBe(true);
  });
});

describe("gradientJS", () => {
  it("interpolates colors", () => {
    const c1 = [1, 0, 0];
    const c2 = [0, 1, 0];
    const c3 = [0, 0, 1];
    const mid = gradientJS(0.5, 0, c1, c2, c3);
    // At t=0.5, should be color2
    expect(mid[0]).toBeCloseTo(0, 1);
    expect(mid[1]).toBeCloseTo(1, 1);
    expect(mid[2]).toBeCloseTo(0, 1);
  });
});

describe("PROCEDURAL_TEXTURES", () => {
  it("has all texture types", () => {
    expect(PROCEDURAL_TEXTURES.checkerboard).toBeDefined();
    expect(PROCEDURAL_TEXTURES.stripes).toBeDefined();
    expect(PROCEDURAL_TEXTURES.gradient).toBeDefined();
    expect(PROCEDURAL_TEXTURES.noise).toBeDefined();
    expect(PROCEDURAL_TEXTURES.voronoi).toBeDefined();
    expect(PROCEDURAL_TEXTURES.marble).toBeDefined();
    expect(PROCEDURAL_TEXTURES.wood).toBeDefined();
    expect(PROCEDURAL_TEXTURES.bricks).toBeDefined();
  });
});

describe("generateProceduralShader", () => {
  it("generates checkerboard shader", () => {
    const shader = generateProceduralShader({ type: "checkerboard", scale: 10 });
    expect(shader).toContain("checkerboard");
    expect(shader).toContain("vUv");
  });

  it("generates gradient shader", () => {
    const shader = generateProceduralShader({ type: "gradient", scale: 1 });
    expect(shader).toContain("gradient");
    expect(shader).toContain("vec3");
  });

  it("generates marble shader", () => {
    const shader = generateProceduralShader({ type: "marble", scale: 5, frequency: 10 });
    expect(shader).toContain("marble");
    expect(shader).toContain("fbm");
  });
});
