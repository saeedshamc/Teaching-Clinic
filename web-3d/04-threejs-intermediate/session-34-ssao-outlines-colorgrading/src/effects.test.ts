import { describe, it, expect } from "vitest";
import { createSSAOShader, createOutlineShader, createColorGradingShader } from "./effects";

describe("SSAO shader", () => {
  it("has required uniforms", () => {
    const s = createSSAOShader();
    expect(s.uniforms.tDiffuse).toBeDefined();
    expect(s.uniforms.tDepth).toBeDefined();
    expect(s.uniforms.radius.value).toBe(0.5);
    expect(s.uniforms.intensity.value).toBe(1.0);
  });

  it("fragment shader samples depth", () => {
    const s = createSSAOShader();
    expect(s.fragmentShader).toContain("texture2D(tDepth");
    expect(s.fragmentShader).toContain("occlusion");
  });
});

describe("Outline shader", () => {
  it("has threshold and color uniforms", () => {
    const s = createOutlineShader(0.3);
    expect(s.uniforms.threshold.value).toBe(0.3);
    expect(s.uniforms.color).toBeDefined();
    expect(s.uniforms.thickness.value).toBe(1.0);
  });

  it("detects edges via depth and normal", () => {
    const s = createOutlineShader();
    expect(s.fragmentShader).toContain("depthDiff");
    expect(s.fragmentShader).toContain("normalDiff");
  });
});

describe("Color grading shader", () => {
  it("has all grading uniforms", () => {
    const s = createColorGradingShader();
    expect(s.uniforms.lift).toBeDefined();
    expect(s.uniforms.gamma).toBeDefined();
    expect(s.uniforms.gain).toBeDefined();
    expect(s.uniforms.saturation.value).toBe(1.0);
    expect(s.uniforms.contrast.value).toBe(1.0);
    expect(s.uniforms.temperature).toBeDefined();
    expect(s.uniforms.tint).toBeDefined();
  });

  it("implements lift/gamma/gain", () => {
    const s = createColorGradingShader();
    expect(s.fragmentShader).toContain("liftGammaGain");
    expect(s.fragmentShader).toContain("saturation");
    expect(s.fragmentShader).toContain("contrast");
  });
});
