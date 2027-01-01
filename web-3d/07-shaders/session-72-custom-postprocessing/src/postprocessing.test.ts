import { describe, it, expect } from "vitest";
import { POSTPROCESSING_SHADERS, getShaderNames, getShaderInfo } from "./postprocessing";

describe("POSTPROCESSING_SHADERS", () => {
  it("has grayscale shader", () => {
    expect(POSTPROCESSING_SHADERS.grayscale).toBeDefined();
    expect(POSTPROCESSING_SHADERS.grayscale.fragmentShader).toContain("gray");
  });

  it("has blur shader", () => {
    expect(POSTPROCESSING_SHADERS.blur).toBeDefined();
    expect(POSTPROCESSING_SHADERS.blur.fragmentShader).toContain("for");
  });

  it("has chromatic aberration", () => {
    expect(POSTPROCESSING_SHADERS.chromaticAberration).toBeDefined();
    expect(POSTPROCESSING_SHADERS.chromaticAberration.fragmentShader).toContain("offset");
  });

  it("has pixelate shader", () => {
    expect(POSTPROCESSING_SHADERS.pixelate).toBeDefined();
    expect(POSTPROCESSING_SHADERS.pixelate.fragmentShader).toContain("floor");
  });

  it("has vignette shader", () => {
    expect(POSTPROCESSING_SHADERS.vignette).toBeDefined();
    expect(POSTPROCESSING_SHADERS.vignette.fragmentShader).toContain("vignette");
  });
});

describe("getShaderNames", () => {
  it("returns all shader names", () => {
    const names = getShaderNames();
    expect(names).toContain("grayscale");
    expect(names).toContain("blur");
    expect(names).toContain("vignette");
  });
});

describe("getShaderInfo", () => {
  it("returns shader info", () => {
    const info = getShaderInfo("blur");
    expect(info.name).toBe("Gaussian Blur");
    expect(info.uniforms.resolution).toBeDefined();
  });
});
