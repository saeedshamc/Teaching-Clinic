import { describe, it, expect } from "vitest";
import { checkSceneSpec, optimizeScene, SCENE_PRESETS } from "./environment_scene";

describe("checkSceneSpec", () => {
  it("passes good indoor scene", () => {
    const result = checkSceneSpec({
      polygons: 50000,
      drawCalls: 40,
      fileSizeMB: 3,
      hasLighting: true,
      hasHDRI: false,
    }, "indoor");
    expect(result.passes).toBe(true);
  });

  it("flags missing HDRI for studio", () => {
    const result = checkSceneSpec({
      polygons: 30000,
      drawCalls: 30,
      fileSizeMB: 2,
      hasLighting: true,
      hasHDRI: false,
    }, "studio");
    expect(result.issues.some(i => i.includes("HDRI"))).toBe(true);
  });

  it("flags too many draw calls", () => {
    const result = checkSceneSpec({
      polygons: 50000,
      drawCalls: 150,
      fileSizeMB: 3,
      hasLighting: true,
      hasHDRI: false,
    }, "indoor");
    expect(result.issues.some(i => i.includes("draw calls"))).toBe(true);
  });
});

describe("optimizeScene", () => {
  it("recommends LOD for high poly", () => {
    const result = optimizeScene({ polygons: 200000, drawCalls: 50, fileSizeMB: 3, type: "outdoor" });
    expect(result.recommendations.some(r => r.includes("LOD"))).toBe(true);
  });

  it("recommends merging for many draw calls", () => {
    const result = optimizeScene({ polygons: 50000, drawCalls: 100, fileSizeMB: 3, type: "indoor" });
    expect(result.recommendations.some(r => r.includes("Merge"))).toBe(true);
  });

  it("recommends compression for large files", () => {
    const result = optimizeScene({ polygons: 50000, drawCalls: 40, fileSizeMB: 10, type: "studio" });
    expect(result.recommendations.some(r => r.includes("Compress"))).toBe(true);
  });

  it("passes optimized scene", () => {
    const result = optimizeScene({ polygons: 50000, drawCalls: 40, fileSizeMB: 3, type: "indoor" });
    expect(result.optimized).toBe(true);
  });
});

describe("SCENE_PRESETS", () => {
  it("has presets for all types", () => {
    expect(SCENE_PRESETS.indoor).toBeDefined();
    expect(SCENE_PRESETS.outdoor).toBeDefined();
    expect(SCENE_PRESETS.studio).toBeDefined();
    expect(SCENE_PRESETS.nature).toBeDefined();
    expect(SCENE_PRESETS.urban).toBeDefined();
    expect(SCENE_PRESETS.abstract).toBeDefined();
  });

  it("studio requires HDRI", () => {
    expect(SCENE_PRESETS.studio?.requiresHDRI).toBe(true);
  });
});
