import { describe, it, expect } from "vitest";
import {
  estimateCompressedSize, recommendCompression, quantizationBits,
  needsCompression, COMPRESSION_METHODS,
} from "./compression";

describe("compression methods", () => {
  it("has all methods", () => {
    expect(COMPRESSION_METHODS.draco).toBeDefined();
    expect(COMPRESSION_METHODS.meshopt).toBeDefined();
    expect(COMPRESSION_METHODS.quantize).toBeDefined();
  });
});

describe("estimateCompressedSize", () => {
  it("reduces size for draco", () => {
    expect(estimateCompressedSize(1000000, "draco")).toBe(100000);
  });
  it("meshopt reduces less than draco", () => {
    expect(estimateCompressedSize(1000000, "meshopt")).toBe(150000);
  });
});

describe("recommendCompression", () => {
  it("recommends meshopt for high vertex count", () => {
    const result = recommendCompression({ vertices: 200000, triangles: 400000, textures: 1, animations: 0 });
    expect(result.method).toBe("meshopt");
  });

  it("recommends meshopt for many textures", () => {
    const result = recommendCompression({ vertices: 50000, triangles: 100000, textures: 5, animations: 0 });
    expect(result.method).toBe("meshopt");
  });

  it("recommends quantize for simple model", () => {
    const result = recommendCompression({ vertices: 5000, triangles: 10000, textures: 1, animations: 0 });
    expect(result.method).toBe("quantize");
  });

  it("recommends draco for medium model", () => {
    const result = recommendCompression({ vertices: 30000, triangles: 60000, textures: 2, animations: 1 });
    expect(result.method).toBe("draco");
  });
});

describe("quantizationBits", () => {
  it("returns appropriate bits", () => {
    expect(quantizationBits("high").position).toBe(20);
    expect(quantizationBits("low").position).toBe(14);
  });
});

describe("needsCompression", () => {
  it("detects large models", () => {
    const result = needsCompression({ vertices: 1000000, triangles: 2000000, textures: 5 });
    expect(result.needed).toBe(true);
  });

  it("detects high vertex count", () => {
    const result = needsCompression({ vertices: 100000, triangles: 200000, textures: 0 });
    expect(result.needed).toBe(true);
  });

  it("passes small models", () => {
    const result = needsCompression({ vertices: 1000, triangles: 2000, textures: 1 });
    expect(result.needed).toBe(false);
  });
});
