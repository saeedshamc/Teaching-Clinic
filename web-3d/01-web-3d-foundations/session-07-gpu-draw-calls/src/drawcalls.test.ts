import { describe, it, expect } from "vitest";
import { analyzeScene, suggestOptimization, estimateMemory, type MeshDesc } from "./drawcalls";

const cube: MeshDesc = {
  name: "cube", geometry: "BoxGeometry", material: "MeshStandardMaterial",
  count: 1, vertices: 24, triangles: 12,
};

describe("analyzeScene", () => {
  it("counts draw calls correctly", () => {
    const report = analyzeScene([cube, { ...cube, count: 5 }]);
    expect(report.totalDrawCalls).toBe(6);
  });

  it("estimates triangles", () => {
    const report = analyzeScene([cube, { ...cube, count: 10 }]);
    expect(report.totalTriangles).toBe(12 * 11);
  });

  it("groups by material", () => {
    const meshes: MeshDesc[] = [
      cube,
      { ...cube, material: "MeshBasicMaterial" },
      { ...cube, material: "MeshBasicMaterial", count: 3 },
    ];
    const report = analyzeScene(meshes);
    expect(report.byMaterial["MeshStandardMaterial"]).toBe(1);
    expect(report.byMaterial["MeshBasicMaterial"]).toBe(4);
  });

  it("suggests instancing for high draw calls", () => {
    const meshes: MeshDesc[] = Array.from({ length: 20 }, (_, i) => ({
      ...cube, name: `tree-${i}`, count: 1,
    }));
    const report = analyzeScene(meshes);
    expect(report.suggestions.some((s) => s.includes("draw calls") || s.includes("instancing"))).toBe(true);
  });

  it("suggests merging for many geometries", () => {
    const meshes: MeshDesc[] = Array.from({ length: 15 }, (_, i) => ({
      ...cube, name: `obj-${i}`, geometry: `Geo${i}`,
    }));
    const report = analyzeScene(meshes);
    expect(report.suggestions.some((s) => s.includes("merge") || s.includes("geometries"))).toBe(true);
  });

  it("estimates FPS tier", () => {
    const light = analyzeScene([cube]);
    expect(light.estimatedFPS).toBe("high");
    
    const heavy: MeshDesc[] = Array.from({ length: 1000 }, (_, i) => ({
      ...cube, name: `m-${i}`, triangles: 10000,
    }));
    const report = analyzeScene(heavy);
    expect(report.estimatedFPS).toBe("low");
  });
});

describe("suggestOptimization", () => {
  it("recommends instancing for same geo+material", () => {
    const meshes = Array.from({ length: 20 }, () => ({ ...cube }));
    expect(suggestOptimization(meshes)).toContain("InstancedMesh");
  });
  it("recommends merging for same material", () => {
    const meshes = Array.from({ length: 10 }, (_, i) => ({
      ...cube, geometry: `Geo${i}`,
    }));
    expect(suggestOptimization(meshes)).toContain("Merge");
  });
  it("recommends batching for few meshes", () => {
    const meshes = [cube, { ...cube, material: "Other" }];
    expect(suggestOptimization(meshes)).toContain("Batch");
  });
});

describe("estimateMemory", () => {
  it("calculates geometry memory", () => {
    const mem = estimateMemory([cube], 2);
    expect(mem.geometryMB).toBeGreaterThan(0);
    expect(mem.totalMB).toBeGreaterThan(mem.geometryMB);
    expect(mem.textureMB).toBe(2);
  });
  it("scales with count", () => {
    const one = estimateMemory([{ ...cube, count: 1 }]);
    const many = estimateMemory([{ ...cube, count: 100 }]);
    expect(many.geometryMB).toBeGreaterThan(one.geometryMB * 50);
  });
});
