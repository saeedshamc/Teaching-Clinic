import { describe, it, expect } from "vitest";
import {
  packTextures, optimalTextureSize, textureMemorySize,
  atlasUV, sceneTextureBudget, BAKING_TYPES,
} from "./textures";

describe("packTextures", () => {
  it("packs textures into atlas", () => {
    const textures = [
      { name: "a", width: 256, height: 256 },
      { name: "b", width: 256, height: 256 },
      { name: "c", width: 512, height: 256 },
    ];
    const result = packTextures(textures, { maxSize: 1024, padding: 4, format: "png" });
    expect(result.layout.length).toBe(3);
    expect(result.atlasWidth).toBeLessThanOrEqual(1024);
    expect(result.atlasHeight).toBeLessThanOrEqual(1024);
  });

  it("sorts by height descending", () => {
    const textures = [
      { name: "small", width: 128, height: 128 },
      { name: "large", width: 512, height: 512 },
    ];
    const result = packTextures(textures, { maxSize: 1024, padding: 4, format: "png" });
    expect(result.layout[0].name).toBe("large");
  });
});

describe("optimalTextureSize", () => {
  it("returns power of 2", () => {
    const size = optimalTextureSize(500, 300, 2);
    expect(size.width).toBe(1024);
    expect(size.height).toBe(1024);
  });

  it("caps at maxSize", () => {
    const size = optimalTextureSize(10000, 10000, 2, 4096);
    expect(size.width).toBe(4096);
    expect(size.height).toBe(4096);
  });
});

describe("textureMemorySize", () => {
  it("calculates RGBA8 size", () => {
    const size = textureMemorySize(1024, 1024, "rgba8");
    expect(size).toBe(1024 * 1024 * 4);
  });

  it("BC1 is smaller", () => {
    const bc1 = textureMemorySize(1024, 1024, "bc1");
    const rgba = textureMemorySize(1024, 1024, "rgba8");
    expect(bc1).toBeLessThan(rgba);
  });
});

describe("atlasUV", () => {
  it("converts local UV to atlas UV", () => {
    const layout = { name: "test", x: 100, y: 200, width: 256, height: 256 };
    const uv = atlasUV(layout, 1024, 1024, 0.5, 0.5);
    expect(uv.u).toBeCloseTo(228 / 1024, 3);
    expect(uv.v).toBeCloseTo(328 / 1024, 3);
  });
});

describe("sceneTextureBudget", () => {
  it("calculates texture budget", () => {
    const result = sceneTextureBudget({
      totalVRAM: 4096,
      geometryMemory: 512,
      renderTargets: 256,
    });
    expect(result.textureBudgetMB).toBeGreaterThan(0);
    expect(result.maxTextures).toBeGreaterThan(0);
  });
});

describe("baking types", () => {
  it("has all baking types", () => {
    expect(BAKING_TYPES.lightmap).toBeDefined();
    expect(BAKING_TYPES.ambientOcclusion).toBeDefined();
    expect(BAKING_TYPES.normalMap).toBeDefined();
  });
});
