import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { inspectModel, animationInfo, findNodes, complexityScore, subtreeBounds } from "./model-loader";

function createTestScene(): THREE.Group {
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xff0000 })
  );
  mesh.name = "TestMesh";
  group.add(mesh);

  const light = new THREE.PointLight(0xffffff, 1);
  light.name = "TestLight";
  group.add(light);

  return group;
}

describe("inspectModel", () => {
  it("collects meshes and materials", () => {
    const scene = createTestScene();
    const model = inspectModel(scene);
    expect(model.meshes).toHaveLength(1);
    expect(model.materials).toHaveLength(1);
    expect(model.lights).toHaveLength(1);
  });

  it("computes bounding box", () => {
    const scene = createTestScene();
    const model = inspectModel(scene);
    expect(model.boundingBox.min.x).toBeCloseTo(-0.5);
    expect(model.boundingBox.max.x).toBeCloseTo(0.5);
  });
});

describe("animationInfo", () => {
  it("returns animation details", () => {
    const clip = new THREE.AnimationClip("test", 2, [
      new THREE.VectorKeyframeTrack(".position", [0, 1], [0,0,0, 1,1,1]),
    ]);
    const info = animationInfo([clip]);
    expect(info[0].name).toBe("test");
    expect(info[0].duration).toBe(2);
    expect(info[0].tracks).toBe(1);
  });
});

describe("findNodes", () => {
  it("finds nodes by pattern", () => {
    const scene = createTestScene();
    const found = findNodes(scene, /Test/);
    expect(found.length).toBeGreaterThanOrEqual(2);
  });
});

describe("complexityScore", () => {
  it("rates simple model as low", () => {
    const scene = createTestScene();
    const model = inspectModel(scene);
    const score = complexityScore(model);
    expect(score.rating).toBe("low");
    expect(score.breakdown.vertices).toBeGreaterThan(0);
  });
});

describe("subtreeBounds", () => {
  it("computes bounds for subtree", () => {
    const scene = createTestScene();
    const bounds = subtreeBounds(scene);
    expect(bounds.min.x).toBeCloseTo(-0.5);
    expect(bounds.max.x).toBeCloseTo(0.5);
  });
});
