import { describe, it, expect } from "vitest";
import * as THREE from "three";
import {
  createThreePointRig, createStudioRig, createDramaticRig, configureShadows,
  addSpotlight, addPointLight, shadowBoundsForScene,
} from "./lighting";

describe("Lighting rigs", () => {
  it("three-point rig has 4 lights", () => {
    const scene = new THREE.Scene();
    const rig = createThreePointRig(scene);
    expect(rig.ambient).toBeInstanceOf(THREE.AmbientLight);
    expect(rig.key).toBeInstanceOf(THREE.DirectionalLight);
    expect(rig.fill).toBeInstanceOf(THREE.DirectionalLight);
    expect(rig.rim).toBeInstanceOf(THREE.DirectionalLight);
  });

  it("dramatic rig has lower ambient", () => {
    const scene = new THREE.Scene();
    const dramatic = createDramaticRig(scene);
    const studio = createStudioRig(new THREE.Scene());
    expect(dramatic.ambient.intensity).toBeLessThan(studio.ambient.intensity);
  });
});

describe("configureShadows", () => {
  it("sets shadow map size", () => {
    const light = new THREE.DirectionalLight();
    configureShadows(light, 1024);
    expect(light.shadow.mapSize.x).toBe(1024);
  });

  it("enables castShadow on key light", () => {
    const scene = new THREE.Scene();
    const rig = createThreePointRig(scene);
    expect(rig.key.castShadow).toBe(true);
  });
});

describe("addSpotlight/addPointLight", () => {
  it("creates spotlight with shadow", () => {
    const scene = new THREE.Scene();
    const spot = addSpotlight(scene, [0, 10, 0], [0, 0, 0]);
    expect(spot).toBeInstanceOf(THREE.SpotLight);
    expect(spot.castShadow).toBe(true);
  });

  it("creates point light", () => {
    const scene = new THREE.Scene();
    const pl = addPointLight(scene, [0, 5, 0], 0xff0000, 2);
    expect(pl).toBeInstanceOf(THREE.PointLight);
    expect(pl.color.getHex()).toBe(0xff0000);
  });
});

describe("shadowBoundsForScene", () => {
  it("returns reasonable bounds", () => {
    const scene = new THREE.Scene();
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(4, 4, 4),
      new THREE.MeshBasicMaterial()
    );
    scene.add(mesh);
    const bounds = shadowBoundsForScene(scene);
    expect(bounds.right).toBeGreaterThan(bounds.left);
    expect(bounds.top).toBeGreaterThan(bounds.bottom);
  });
});
