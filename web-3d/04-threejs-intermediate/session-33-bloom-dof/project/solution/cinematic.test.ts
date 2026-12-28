import { describe, it, expect } from "vitest";
import {
  createDOFShader, estimateBloomContribution,
  CinematicGrading, createFilmGrainShader,
} from "./cinematic";

describe("DOF shader", () => {
  it("has correct uniforms", () => {
    const shader = createDOFShader();
    expect(shader.uniforms.focusDistance).toBeDefined();
    expect(shader.uniforms.maxBlur).toBeDefined();
    expect(shader.uniforms.tDepth).toBeDefined();
  });
});

describe("Bloom estimation", () => {
  it("suggests none for low bright pixels", () => {
    expect(estimateBloomContribution(5, 1000).suggestion).toBe("none");
  });
  it("suggests subtle for moderate", () => {
    expect(estimateBloomContribution(30, 1000).suggestion).toBe("subtle");
  });
  it("suggests strong for high", () => {
    expect(estimateBloomContribution(100, 1000).suggestion).toBe("strong");
  });
  it("suggests too-much for very high", () => {
    expect(estimateBloomContribution(200, 1000).suggestion).toBe("too-much");
  });
});

describe("Cinematic grading", () => {
  it("has 5 presets", () => {
    expect(Object.keys(CinematicGrading)).toHaveLength(5);
  });
  it("each preset has required fields", () => {
    for (const p of Object.values(CinematicGrading)) {
      expect(p.name).toBeTruthy();
      expect(p.shadows).toBeDefined();
      expect(p.highlights).toBeDefined();
      expect(p.saturation).toBeGreaterThanOrEqual(0);
      expect(p.contrast).toBeGreaterThan(0);
    }
  });
});

describe("Film grain", () => {
  it("has time and intensity uniforms", () => {
    const shader = createFilmGrainShader();
    expect(shader.uniforms.time).toBeDefined();
    expect(shader.uniforms.intensity.value).toBe(0.05);
  });
});
