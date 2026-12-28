import { describe, it, expect } from "vitest";
import {
  parseGltf, accessorInfo, accessorByteRange, meshStats, sceneStats,
  materialInfo, sizeBreakdown, COMPONENT_TYPES, ACCESSOR_TYPES, PRIMITIVE_MODES,
} from "./gltf";

const mockGltf = {
  asset: { version: "2.0" },
  scene: 0,
  scenes: [{ nodes: [0] }],
  nodes: [
    { name: "Root", children: [1] },
    { name: "Mesh", mesh: 0 },
  ],
  meshes: [{
    name: "Cube",
    primitives: [{
      attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 },
      indices: 3,
      material: 0,
      mode: 4,
    }],
  }],
  accessors: [
    { bufferView: 0, componentType: 5126, count: 24, type: "VEC3" }, // positions
    { bufferView: 1, componentType: 5126, count: 24, type: "VEC3" }, // normals
    { bufferView: 2, componentType: 5126, count: 24, type: "VEC2" }, // uvs
    { bufferView: 3, componentType: 5123, count: 36, type: "SCALAR" }, // indices
  ],
  bufferViews: [
    { buffer: 0, byteOffset: 0, byteLength: 288 },
    { buffer: 0, byteOffset: 288, byteLength: 288 },
    { buffer: 0, byteOffset: 576, byteLength: 192 },
    { buffer: 0, byteOffset: 768, byteLength: 72 },
  ],
  buffers: [{ byteLength: 840 }],
  materials: [{
    name: "Red",
    pbrMetallicRoughness: {
      baseColorFactor: [1, 0, 0, 1],
      metallicFactor: 0.5,
      roughnessFactor: 0.5,
    },
  }],
};

describe("gltf constants", () => {
  it("has component types", () => {
    expect(COMPONENT_TYPES[5126].name).toBe("FLOAT");
    expect(COMPONENT_TYPES[5123].name).toBe("UNSIGNED_SHORT");
  });

  it("has accessor types", () => {
    expect(ACCESSOR_TYPES.VEC3).toBe(3);
    expect(ACCESSOR_TYPES.SCALAR).toBe(1);
  });

  it("has primitive modes", () => {
    expect(PRIMITIVE_MODES[4]).toBe("TRIANGLES");
  });
});

describe("accessorInfo", () => {
  it("returns correct info for position accessor", () => {
    const gltf = parseGltf(mockGltf);
    const info = accessorInfo(gltf, 0);
    expect(info?.componentType).toBe("FLOAT");
    expect(info?.componentsPerElement).toBe(3);
    expect(info?.count).toBe(24);
    expect(info?.byteLength).toBe(288);
  });

  it("returns null for invalid index", () => {
    const gltf = parseGltf(mockGltf);
    expect(accessorInfo(gltf, 999)).toBeNull();
  });
});

describe("accessorByteRange", () => {
  it("calculates byte range", () => {
    const gltf = parseGltf(mockGltf);
    const range = accessorByteRange(gltf, 0);
    expect(range?.byteOffset).toBe(0);
    expect(range?.byteLength).toBe(288);
  });
});

describe("meshStats", () => {
  it("counts vertices and triangles", () => {
    const gltf = parseGltf(mockGltf);
    const stats = meshStats(gltf);
    expect(stats.totalVertices).toBe(24);
    expect(stats.totalTriangles).toBe(12); // 36 indices / 3
    expect(stats.materialsUsed.has(0)).toBe(true);
  });
});

describe("sceneStats", () => {
  it("counts nodes and depth", () => {
    const gltf = parseGltf(mockGltf);
    const stats = sceneStats(gltf);
    expect(stats.nodeCount).toBe(2);
    expect(stats.meshNodes).toBe(1);
    expect(stats.maxDepth).toBe(2);
  });
});

describe("materialInfo", () => {
  it("returns material details", () => {
    const gltf = parseGltf(mockGltf);
    const info = materialInfo(gltf, 0);
    expect(info?.name).toBe("Red");
    expect(info?.metallic).toBe(0.5);
    expect(info?.roughness).toBe(0.5);
  });
});

describe("sizeBreakdown", () => {
  it("estimates sizes", () => {
    const gltf = parseGltf(mockGltf);
    const sizes = sizeBreakdown(gltf, 1000);
    expect(sizes.binarySize).toBe(1000);
    expect(sizes.meshCount).toBeUndefined(); // not in breakdown
    expect(sizes.textureCount).toBe(0);
  });
});
