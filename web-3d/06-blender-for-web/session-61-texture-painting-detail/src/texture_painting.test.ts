import { describe, it, expect } from "vitest";
import { checkTextureMaps, getTextureResolution, TEXTURE_MAPS } from "./texture_painting";

describe("checkTextureMaps", () => {
  it("passes complete maps", () => {
    const result = checkTextureMaps({
      hasBaseColor: true,
      hasNormal: true,
      hasRoughness: true,
      hasMetallic: true,
      hasAO: true,
    });
    expect(result.complete).toBe(true);
    expect(result.missing).toHaveLength(0);
  });

  it("flags missing normal map", () => {
    const result = checkTextureMaps({
      hasBaseColor: true,
      hasNormal: false,
      hasRoughness: true,
      hasMetallic: true,
      hasAO: true,
    });
    expect(result.complete).toBe(false);
    expect(result.missing).toContain("Normal Map");
    expect(result.recommendations.some(r => r.includes("normal"))).toBe(true);
  });

  it("flags multiple missing maps", () => {
    const result = checkTextureMaps({
      hasBaseColor: true,
      hasNormal: false,
      hasRoughness: false,
      hasMetallic: false,
      hasAO: false,
    });
    expect(result.missing.length).toBeGreaterThan(0);
  });
});

describe("getTextureResolution", () => {
  it("returns high res for close objects", () => {
    const result = getTextureResolution(1, 1.5);
    expect(result.recommended).toBe(4096);
  });

  it("returns medium res for medium distance", () => {
    const result = getTextureResolution(1, 3);
    expect(result.recommended).toBe(2048);
  });

  it("returns low res for far objects", () => {
    const result = getTextureResolution(1, 15);
    expect(result.recommended).toBe(512);
  });
});

describe("TEXTURE_MAPS", () => {
  it("has all PBR maps", () => {
    expect(TEXTURE_MAPS.baseColor).toBeDefined();
    expect(TEXTURE_MAPS.normal).toBeDefined();
    expect(TEXTURE_MAPS.roughness).toBeDefined();
    expect(TEXTURE_MAPS.metallic).toBeDefined();
    expect(TEXTURE_MAPS.ao).toBeDefined();
  });

  it("base color is sRGB", () => {
    expect(TEXTURE_MAPS.baseColor.sRGB).toBe(true);
  });

  it("normal map is not sRGB", () => {
    expect(TEXTURE_MAPS.normal.sRGB).toBe(false);
  });
});
