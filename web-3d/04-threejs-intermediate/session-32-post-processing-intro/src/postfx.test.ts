import { describe, it, expect } from "vitest";
import { GrayscaleShader, VignetteShader, ChromaticAberrationShader, PixelateShader } from "./postfx";

describe("Shader definitions", () => {
  it("all shaders have required properties", () => {
    for (const shader of [GrayscaleShader, VignetteShader, ChromaticAberrationShader, PixelateShader]) {
      expect(shader.uniforms).toBeDefined();
      expect(shader.vertexShader).toContain("gl_Position");
      expect(shader.fragmentShader).toContain("gl_FragColor");
    }
  });

  it("GrayscaleShader has amount uniform", () => {
    expect(GrayscaleShader.uniforms.amount).toBeDefined();
  });

  it("VignetteShader has offset and darkness", () => {
    expect(VignetteShader.uniforms.offset).toBeDefined();
    expect(VignetteShader.uniforms.darkness).toBeDefined();
  });

  it("ChromaticAberrationShader has amount", () => {
    expect(ChromaticAberrationShader.uniforms.amount.value).toBeCloseTo(0.005);
  });

  it("PixelateShader has pixelSize", () => {
    expect(PixelateShader.uniforms.pixelSize.value).toBe(4);
  });
});
