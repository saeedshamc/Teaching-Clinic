import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { createLOD, lodDistances, lodSavings, HLOD } from "./lod";

describe("createLOD", () => {
  it("creates LOD with correct levels", () => {
    const high = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());
    const low = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());
    const lod = createLOD([
      { distance: 0, object: high },
      { distance: 50, object: low },
    ]);
    expect(lod.levels).toHaveLength(2);
  });
});

describe("lodDistances", () => {
  it("returns sorted distances", () => {
    const distances = lodDistances(10, 50, 500);
    expect(distances.length).toBeGreaterThan(1);
    for (let i = 1; i < distances.length; i++) {
      expect(distances[i]).toBeGreaterThan(distances[i - 1]);
    }
  });
});

describe("lodSavings", () => {
  it("calculates vertex savings", () => {
    const levels = [
      { vertexCount: 10000, distance: 0 },
      { vertexCount: 1000, distance: 50 },
      { vertexCount: 100, distance: 100 },
    ];
    const distances = [10, 60, 150]; // near, mid, far
    const result = lodSavings(levels, distances);
    expect(result.savings).toBeGreaterThan(0);
    expect(result.savingsPercent).toBeGreaterThan(0);
  });
});

describe("HLOD", () => {
  it("creates hierarchical LOD", () => {
    const hlod = new HLOD();
    const objects = [new THREE.Mesh(), new THREE.Mesh()];
    hlod.addCluster(objects, new THREE.Vector3(), 10);
    expect(hlod.getObject().children.length).toBe(1);
  });
});
