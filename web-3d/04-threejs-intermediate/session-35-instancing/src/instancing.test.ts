import { describe, it, expect } from "vitest";
import * as THREE from "three";
import {
  createInstancedMesh, gridInstances, randomInstances,
  instancingSavings, anyInstanceVisible,
} from "./instancing";

describe("createInstancedMesh", () => {
  it("creates mesh with correct count", () => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshBasicMaterial();
    const instances = gridInstances(10, 1, 2);
    const mesh = createInstancedMesh(geo, mat, instances);
    expect(mesh.count).toBe(10);
  });

  it("sets colors", () => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshBasicMaterial();
    const instances = [
      { position: new THREE.Vector3(), rotation: new THREE.Euler(), scale: new THREE.Vector3(1,1,1), color: new THREE.Color(1,0,0) },
    ];
    const mesh = createInstancedMesh(geo, mat, instances);
    expect(mesh.instanceColor).toBeDefined();
  });
});

describe("gridInstances", () => {
  it("generates correct count", () => {
    expect(gridInstances(25, 1, 2)).toHaveLength(25);
  });

  it("positions are spaced correctly", () => {
    const instances = gridInstances(4, 1, 2);
    expect(instances[0].position.x).not.toBe(instances[1].position.x);
  });
});

describe("randomInstances", () => {
  it("generates deterministic results with seed", () => {
    const a = randomInstances(10, {x:10,y:10,z:10}, 1, 42);
    const b = randomInstances(10, {x:10,y:10,z:10}, 1, 42);
    expect(a[0].position.x).toBe(b[0].position.x);
  });

  it("different seeds give different results", () => {
    const a = randomInstances(10, {x:10,y:10,z:10}, 1, 42);
    const b = randomInstances(10, {x:10,y:10,z:10}, 1, 99);
    expect(a[0].position.x).not.toBe(b[0].position.x);
  });
});

describe("instancingSavings", () => {
  it("recommends instancing for many instances", () => {
    const result = instancingSavings(1000, 100);
    expect(result.recommendation).toContain("Instancing");
    expect(result.instancedDrawCalls).toBe(1);
    expect(result.individualDrawCalls).toBe(1000);
  });

  it("says individual meshes for few", () => {
    const result = instancingSavings(5, 100);
    expect(result.recommendation).toContain("Individual");
  });
});
