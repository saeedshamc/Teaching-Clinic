import { describe, it, expect } from "vitest";
import { createWaveShader, createRippleShader, createFlagWave, WAVE_TYPES, DISTORTION_TYPES } from "./distortions";

describe("createWaveShader", () => {
  it("creates sine wave shader", () => {
    const shader = createWaveShader({ type: "sine", amplitude: 0.1, frequency: 5, speed: 2 });
    expect(shader).toContain("sin");
    expect(shader).toContain("transformed.y");
    expect(shader).toContain("uTime");
  });

  it("creates radial wave shader", () => {
    const shader = createWaveShader({ type: "radial", amplitude: 0.1, frequency: 5, speed: 2 });
    expect(shader).toContain("length");
    expect(shader).toContain("dist");
  });

  it("creates directional wave shader", () => {
    const shader = createWaveShader({ type: "directional", amplitude: 0.1, frequency: 5, speed: 2 });
    expect(shader).toContain("dot");
    expect(shader).toContain("dir");
  });

  it("respects custom axis", () => {
    const shader = createWaveShader({ type: "sine", amplitude: 0.1, frequency: 5, speed: 2, axis: "x" });
    expect(shader).toContain("transformed.x");
  });
});

describe("createRippleShader", () => {
  it("creates ripple shader with center", () => {
    const shader = createRippleShader({
      center: [0, 0, 0],
      speed: 2,
      frequency: 5,
      amplitude: 0.1,
    });
    expect(shader).toContain("center");
    expect(shader).toContain("distance");
    expect(shader).toContain("exp");
  });
});

describe("createFlagWave", () => {
  it("creates flag wave shader", () => {
    const result = createFlagWave({ amplitude: 0.2, frequency: 2, speed: 3 });
    expect(result.vertexShader).toContain("uv.x");
    expect(result.vertexShader).toContain("uTime");
    expect(result.geometrySegments).toBe(50);
  });

  it("respects custom segments", () => {
    const result = createFlagWave({ amplitude: 0.2, frequency: 2, speed: 3, segments: 100 });
    expect(result.geometrySegments).toBe(100);
  });
});

describe("WAVE_TYPES", () => {
  it("has all wave types", () => {
    expect(WAVE_TYPES.sine).toBeDefined();
    expect(WAVE_TYPES.noise).toBeDefined();
    expect(WAVE_TYPES.radial).toBeDefined();
    expect(WAVE_TYPES.directional).toBeDefined();
  });
});

describe("DISTORTION_TYPES", () => {
  it("has all distortion types", () => {
    expect(DISTORTION_TYPES.vertex).toBeDefined();
    expect(DISTORTION_TYPES.normal).toBeDefined();
    expect(DISTORTION_TYPES.uv).toBeDefined();
    expect(DISTORTION_TYPES.color).toBeDefined();
  });

  it("vertex distortion uses begin_vertex", () => {
    expect(DISTORTION_TYPES.vertex.location).toContain("begin_vertex");
  });
});
