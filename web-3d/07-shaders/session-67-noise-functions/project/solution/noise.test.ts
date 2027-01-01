import { describe, it, expect } from "vitest";
import { valueNoiseJS, fbmJS, NOISE_TYPES, generateNoiseChunk } from "./noise";

describe("valueNoiseJS", () => {
  it("returns value in [0, 1] range", () => {
    for (let i = 0; i < 100; i++) {
      const v = valueNoiseJS(Math.random() * 10, Math.random() * 10);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
    }
  });

  it("is deterministic", () => {
    const v1 = valueNoiseJS(1.5, 2.5);
    const v2 = valueNoiseJS(1.5, 2.5);
    expect(v1).toBe(v2);
  });

  it("produces different values at different points", () => {
    const v1 = valueNoiseJS(0.1, 0.1);
    const v2 = valueNoiseJS(0.5, 0.5);
    const v3 = valueNoiseJS(0.9, 0.9);
    // Values should generally differ (not guaranteed but very likely)
    expect(v1).not.toBe(v2);
    expect(v2).not.toBe(v3);
  });
});

describe("fbmJS", () => {
  it("returns value in reasonable range", () => {
    const v = fbmJS(1.0, 1.0);
    expect(v).toBeGreaterThan(0);
    expect(v).toBeLessThan(2); // fbm can exceed 1 slightly
  });

  it("is deterministic", () => {
    const v1 = fbmJS(3.14, 2.71);
    const v2 = fbmJS(3.14, 2.71);
    expect(v1).toBe(v2);
  });

  it("more octaves = more detail (different values)", () => {
    const v1 = fbmJS(1.0, 1.0, 1);
    const v3 = fbmJS(1.0, 1.0, 5);
    expect(v1).not.toBe(v3);
  });
});

describe("NOISE_TYPES", () => {
  it("has all noise types", () => {
    expect(NOISE_TYPES.value).toBeDefined();
    expect(NOISE_TYPES.simplex).toBeDefined();
    expect(NOISE_TYPES.perlin).toBeDefined();
    expect(NOISE_TYPES.fbm).toBeDefined();
  });

  it("fbm has highest cost", () => {
    expect(NOISE_TYPES.fbm.cost).toContain("High");
  });
});

describe("generateNoiseChunk", () => {
  it("generates value noise chunk", () => {
    const chunk = generateNoiseChunk("value");
    expect(chunk).toContain("hash");
    expect(chunk).toContain("valueNoise");
  });

  it("generates fbm chunk with all functions", () => {
    const chunk = generateNoiseChunk("fbm");
    expect(chunk).toContain("hash");
    expect(chunk).toContain("valueNoise");
    expect(chunk).toContain("fbm");
  });

  it("generates simplex chunk", () => {
    const chunk = generateNoiseChunk("simplex");
    expect(chunk).toContain("snoise");
    expect(chunk).toContain("mod289");
  });
});
