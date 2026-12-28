import { describe, it, expect } from "vitest";
import { estimateSavings, needsOptimization, GLTF_TRANSFORM_COMMANDS, WEB_PIPELINE } from "./optimizer";

describe("optimization commands", () => {
  it("has gltf-transform commands", () => {
    expect(GLTF_TRANSFORM_COMMANDS.length).toBeGreaterThan(5);
    expect(GLTF_TRANSFORM_COMMANDS[0].command).toContain("inspect");
  });

  it("has web pipeline", () => {
    expect(WEB_PIPELINE.length).toBe(6);
    expect(WEB_PIPELINE[0].tool).toBe("gltf-transform");
  });
});

describe("estimateSavings", () => {
  it("estimates reduction for draco", () => {
    const result = estimateSavings(["draco"]);
    expect(result.estimatedReduction).toBeGreaterThan(70);
  });

  it("estimates reduction for multiple steps", () => {
    const result = estimateSavings(["prune", "webp", "draco"]);
    expect(result.estimatedReduction).toBeGreaterThan(80);
  });

  it("returns smaller optimized size", () => {
    const result = estimateSavings(["optimize"]);
    expect(result.optimizedSize).toBeLessThan(result.originalSize);
  });
});

describe("needsOptimization", () => {
  it("flags large files", () => {
    const result = needsOptimization({
      fileSize: 10 * 1024 * 1024,
      vertices: 50000,
      textures: 3,
      animations: 1,
    });
    expect(result.needed).toBe(true);
    expect(result.priority).toBe("high");
  });

  it("flags high vertex count", () => {
    const result = needsOptimization({
      fileSize: 500 * 1024,
      vertices: 200000,
      textures: 0,
      animations: 0,
    });
    expect(result.needed).toBe(true);
    expect(result.steps).toContain("draco");
  });

  it("passes small models", () => {
    const result = needsOptimization({
      fileSize: 100 * 1024,
      vertices: 1000,
      textures: 0,
      animations: 0,
    });
    expect(result.needed).toBe(false);
  });
});
