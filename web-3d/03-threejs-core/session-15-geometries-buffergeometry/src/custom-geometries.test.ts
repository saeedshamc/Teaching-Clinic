import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { createPyramidGeometry, createWavePlaneGeometry, createSpiralGeometry } from "./custom-geometries";

describe("createPyramidGeometry", () => {
  it("has correct vertex count", () => {
    const geo = createPyramidGeometry(1);
    // 4 sides × 3 verts + base 6 verts = 18
    expect(geo.attributes.position.count).toBe(18);
  });
  it("has normals", () => {
    const geo = createPyramidGeometry(1);
    expect(geo.attributes.normal).toBeDefined();
  });
  it("has indices", () => {
    const geo = createPyramidGeometry(1);
    expect(geo.index).not.toBeNull();
  });
});

describe("createWavePlaneGeometry", () => {
  it("displaces vertices in Z", () => {
    const geo = createWavePlaneGeometry(4, 4, 16, 0.5, 1);
    const pos = geo.attributes.position;
    let hasDisplacement = false;
    for (let i = 0; i < pos.count; i++) {
      if (Math.abs(pos.getZ(i)) > 0.01) hasDisplacement = true;
    }
    expect(hasDisplacement).toBe(true);
  });
});

describe("createSpiralGeometry", () => {
  it("is a TubeGeometry", () => {
    const geo = createSpiralGeometry();
    expect(geo).toBeInstanceOf(THREE.TubeGeometry);
  });
});
