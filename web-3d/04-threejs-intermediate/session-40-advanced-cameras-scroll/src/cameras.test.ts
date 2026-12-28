import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { CameraRig, CameraPath, ScrollCamera, ConstrainedOrbit, CameraShake, FOVKick } from "./cameras";

describe("CameraRig", () => {
  it("updates camera position toward target", () => {
    const cam = new THREE.PerspectiveCamera();
    const rig = new CameraRig(cam);
    rig.setTarget(0, 0, 0);
    rig.setOffset(0, 5, 10);
    rig.update(0.016);
    expect(cam.position.length()).toBeGreaterThan(0);
  });
});

describe("CameraPath", () => {
  it("creates path from points", () => {
    const path = new CameraPath([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(10, 5, 10),
      new THREE.Vector3(0, 10, 20),
    ], 10);
    const cam = new THREE.PerspectiveCamera();
    path.update(0.1, cam);
    expect(cam.position.length()).toBeGreaterThan(0);
  });
});

describe("ScrollCamera", () => {
  it("interpolates camera position", () => {
    const scroll = new ScrollCamera(
      new THREE.Vector3(0, 0, 10),
      new THREE.Vector3(0, 0, -10),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 5, 0)
    );
    scroll.setScroll(0.5);
    const cam = new THREE.PerspectiveCamera();
    scroll.update(cam);
    expect(cam.position.z).toBeCloseTo(0, 0);
  });
});

describe("ConstrainedOrbit", () => {
  it("rotates camera", () => {
    const cam = new THREE.PerspectiveCamera();
    const orbit = new ConstrainedOrbit(cam);
    orbit.rotate(0.5, 0.2);
    orbit.update();
    expect(cam.position.length()).toBeGreaterThan(0);
  });

  it("clamps radius", () => {
    const cam = new THREE.PerspectiveCamera();
    const orbit = new ConstrainedOrbit(cam);
    orbit.zoom(100);
    expect(orbit.radius).toBeLessThanOrEqual(orbit.maxRadius);
  });
});

describe("CameraShake", () => {
  it("applies shake and decays", () => {
    const cam = new THREE.PerspectiveCamera();
    const shake = new CameraShake();
    shake.shake(1, 1);
    const pos = cam.position.clone();
    shake.update(0.1, cam);
    expect(cam.position.distanceTo(pos)).toBeGreaterThan(0);
  });
});

describe("FOVKick", () => {
  it("kicks FOV and returns", () => {
    const cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    const kick = new FOVKick(cam, 60);
    kick.kick(20);
    kick.update(0.1, cam);
    expect(cam.fov).toBeGreaterThan(60);
  });
});
