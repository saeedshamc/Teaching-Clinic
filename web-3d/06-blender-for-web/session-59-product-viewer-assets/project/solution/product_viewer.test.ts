import { describe, it, expect } from "vitest";
import { checkProductSpec, optimizeProduct, DEFAULT_PRODUCT_SPEC, PRODUCT_CAMERA } from "./product_viewer";

describe("checkProductSpec", () => {
  it("passes good product", () => {
    const result = checkProductSpec({
      polygons: 30000,
      textures: 3,
      fileSizeMB: 3,
      hasUV: true,
      hasPBR: true,
      hasAnimation: false,
    });
    expect(result.passes).toBe(true);
  });

  it("flags too many polygons", () => {
    const result = checkProductSpec({
      polygons: 100000,
      textures: 3,
      fileSizeMB: 3,
      hasUV: true,
      hasPBR: true,
      hasAnimation: false,
    });
    expect(result.passes).toBe(false);
    expect(result.issues.some(i => i.includes("polygons"))).toBe(true);
  });

  it("flags missing UVs", () => {
    const result = checkProductSpec({
      polygons: 30000,
      textures: 3,
      fileSizeMB: 3,
      hasUV: false,
      hasPBR: true,
      hasAnimation: false,
    });
    expect(result.issues.some(i => i.includes("UV"))).toBe(true);
  });

  it("flags missing animations when required", () => {
    const spec = { ...DEFAULT_PRODUCT_SPEC, animationRequired: true };
    const result = checkProductSpec({
      polygons: 30000,
      textures: 3,
      fileSizeMB: 3,
      hasUV: true,
      hasPBR: true,
      hasAnimation: false,
    }, spec);
    expect(result.issues.some(i => i.includes("animations"))).toBe(true);
  });
});

describe("optimizeProduct", () => {
  it("recommends decimation for high poly", () => {
    const result = optimizeProduct({ polygons: 200000, textures: 4, fileSizeMB: 3 });
    expect(result.recommendations.some(r => r.includes("Decimate"))).toBe(true);
  });

  it("recommends compression for large files", () => {
    const result = optimizeProduct({ polygons: 30000, textures: 4, fileSizeMB: 10 });
    expect(result.recommendations.some(r => r.includes("Compress"))).toBe(true);
    expect(result.recommendations.some(r => r.includes("Draco"))).toBe(true);
  });

  it("passes optimized product", () => {
    const result = optimizeProduct({ polygons: 30000, textures: 3, fileSizeMB: 3 });
    expect(result.optimized).toBe(true);
  });
});

describe("PRODUCT_CAMERA", () => {
  it("has correct settings", () => {
    expect(PRODUCT_CAMERA.fov).toBe(35);
    expect(PRODUCT_CAMERA.position).toEqual([0, 0, 5]);
  });
});
