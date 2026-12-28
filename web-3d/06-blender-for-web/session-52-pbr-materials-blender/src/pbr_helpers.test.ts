import { describe, it, expect } from "vitest";
import { validatePBRScript, checkWebCompatibility, PBR_PRESETS } from "./pbr_helpers";

describe("validatePBRScript", () => {
  it("validates PBR script", () => {
    const result = validatePBRScript();
    expect(result.hasPrincipled).toBe(true);
    expect(result.hasMaterials).toBe(true);
    expect(result.hasTextures).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
});

describe("PBR_PRESETS", () => {
  it("has common materials", () => {
    expect(PBR_PRESETS.metal).toBeDefined();
    expect(PBR_PRESETS.glass).toBeDefined();
    expect(PBR_PRESETS.fabric).toBeDefined();
  });

  it("metal has correct values", () => {
    expect(PBR_PRESETS.metal.metallic).toBe(1.0);
    expect(PBR_PRESETS.metal.roughness).toBeLessThan(0.5);
  });
});

describe("checkWebCompatibility", () => {
  it("passes standard material", () => {
    const result = checkWebCompatibility({
      hasPrincipled: true,
      hasEmission: false,
      hasTransmission: false,
      hasAlphaMode: "OPAQUE",
    });
    expect(result.compatible).toBe(true);
  });

  it("warns about transmission", () => {
    const result = checkWebCompatibility({
      hasPrincipled: true,
      hasEmission: false,
      hasTransmission: true,
      hasAlphaMode: "OPAQUE",
    });
    expect(result.warnings.some(w => w.includes("transmission"))).toBe(true);
  });
});
