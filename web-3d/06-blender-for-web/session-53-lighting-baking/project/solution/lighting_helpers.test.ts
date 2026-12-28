import { describe, it, expect } from "vitest";
import { validateLightingScript, lightmapRequirements, BAKE_TYPES } from "./lighting_helpers";

describe("validateLightingScript", () => {
  it("validates lighting script", () => {
    const result = validateLightingScript();
    expect(result.hasLights).toBe(true);
    expect(result.hasWorld).toBe(true);
    expect(result.hasBake).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
});

describe("BAKE_TYPES", () => {
  it("has all bake types", () => {
    expect(BAKE_TYPES.ambient_occlusion).toBeDefined();
    expect(BAKE_TYPES.diffuse).toBeDefined();
    expect(BAKE_TYPES.normal).toBeDefined();
  });
});

describe("lightmapRequirements", () => {
  it("requires no overlaps", () => {
    expect(lightmapRequirements().noOverlaps).toBe(true);
  });

  it("has adequate margin", () => {
    expect(lightmapRequirements().margin).toBeGreaterThanOrEqual(0.05);
  });
});
