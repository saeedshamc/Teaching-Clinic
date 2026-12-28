import { describe, it, expect } from "vitest";
import * as THREE from "three";
import {
  moveTowards, lookAt2D, orbit, getForward, getRight, worldDelta, setFromSpherical,
} from "./transforms";

describe("moveTowards", () => {
  it("moves toward target", () => {
    const obj = new THREE.Object3D();
    obj.position.set(0, 0, 0);
    moveTowards(obj, new THREE.Vector3(10, 0, 0), 3);
    expect(obj.position.x).toBe(3);
  });
  it("snaps when close", () => {
    const obj = new THREE.Object3D();
    obj.position.set(9, 0, 0);
    moveTowards(obj, new THREE.Vector3(10, 0, 0), 3);
    expect(obj.position.x).toBe(10);
  });
});

describe("lookAt2D", () => {
  it("rotates to face target", () => {
    const obj = new THREE.Object3D();
    obj.position.set(0, 0, 0);
    lookAt2D(obj, new THREE.Vector3(1, 0, 0));
    // atan2(1, 0) = PI/2
    expect(obj.rotation.y).toBeCloseTo(Math.PI / 2);
  });
});

describe("orbit", () => {
  it("positions on circle", () => {
    const obj = new THREE.Object3D();
    orbit(obj, new THREE.Vector3(0, 0, 0), 5, Math.PI / 2, 1);
    expect(obj.position.x).toBeCloseTo(0);
    expect(obj.position.z).toBeCloseTo(5);
    expect(obj.position.y).toBe(1);
  });
});

describe("getForward/getRight", () => {
  it("returns local axes in world space", () => {
    const obj = new THREE.Object3D();
    const fwd = getForward(obj);
    expect(fwd.z).toBeCloseTo(1); // default forward is +Z
  });
  it("right is perpendicular to forward", () => {
    const obj = new THREE.Object3D();
    obj.rotation.y = Math.PI / 2;
    const fwd = getForward(obj);
    const right = getRight(obj);
    expect(fwd.dot(right)).toBeCloseTo(0);
  });
});

describe("worldDelta", () => {
  it("computes world-space difference", () => {
    const a = new THREE.Object3D();
    a.position.set(0, 0, 0);
    const b = new THREE.Object3D();
    b.position.set(3, 4, 0);
    const d = worldDelta(a, b);
    expect(d.x).toBeCloseTo(3);
    expect(d.y).toBeCloseTo(4);
  });
});

describe("setFromSpherical", () => {
  it("converts spherical to cartesian", () => {
    const obj = new THREE.Object3D();
    setFromSpherical(obj, 10, Math.PI / 2, 0);
    expect(obj.position.x).toBeCloseTo(10);
    expect(obj.position.y).toBeCloseTo(0);
    expect(obj.position.z).toBeCloseTo(0);
  });
});
