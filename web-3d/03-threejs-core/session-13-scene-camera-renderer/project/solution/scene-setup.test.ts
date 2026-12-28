import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { createCamera, createScene, addGround, addLighting } from "./scene-setup";

describe("createScene", () => {
  it("creates scene with background color", () => {
    const scene = createScene({ background: 0xff0000, cameraType: "perspective", cameraPosition: [0,0,5] });
    expect(scene.background).toBeInstanceOf(THREE.Color);
    expect((scene.background as THREE.Color).getHex()).toBe(0xff0000);
  });

  it("adds fog when configured", () => {
    const scene = createScene({
      background: 0x000000, cameraType: "perspective", cameraPosition: [0,0,5],
      fog: { color: 0x111111, near: 10, far: 50 },
    });
    expect(scene.fog).toBeInstanceOf(THREE.Fog);
    expect(scene.fog!.near).toBe(10);
    expect(scene.fog!.far).toBe(50);
  });
});

describe("createCamera", () => {
  it("creates perspective camera", () => {
    const cam = createCamera({
      background: 0, cameraType: "perspective", cameraPosition: [5, 5, 5],
      fov: 60, aspect: 16/9,
    });
    expect(cam).toBeInstanceOf(THREE.PerspectiveCamera);
    expect((cam as THREE.PerspectiveCamera).fov).toBe(60);
    expect(cam.position.x).toBe(5);
  });

  it("creates orthographic camera", () => {
    const cam = createCamera({
      background: 0, cameraType: "orthographic", cameraPosition: [0, 0, 10],
    });
    expect(cam).toBeInstanceOf(THREE.OrthographicCamera);
  });

  it("camera looks at target", () => {
    const cam = createCamera({
      background: 0, cameraType: "perspective",
      cameraPosition: [0, 0, 10], lookAt: [0, 0, 0],
    });
    // Camera should face -Z direction
    const dir = new THREE.Vector3();
    cam.getWorldDirection(dir);
    expect(dir.z).toBeCloseTo(-1);
  });
});

describe("addGround", () => {
  it("adds a plane to scene", () => {
    const scene = new THREE.Scene();
    const plane = addGround(scene);
    expect(plane).toBeInstanceOf(THREE.Mesh);
    expect(scene.children).toContain(plane);
    expect(plane.rotation.x).toBeCloseTo(-Math.PI / 2);
  });
});

describe("addLighting", () => {
  it("adds ambient + 3 directional lights", () => {
    const scene = new THREE.Scene();
    addLighting(scene);
    const lights = scene.children.filter(c => c instanceof THREE.Light);
    expect(lights.length).toBe(4); // ambient + key + fill + rim
  });
});
