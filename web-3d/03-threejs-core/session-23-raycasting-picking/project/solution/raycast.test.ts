import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { getNDC, raycastFromMouse, raycastObject } from "./raycast";

describe("getNDC", () => {
  it("converts center to (0,0)", () => {
    const mockEl = {
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }),
    } as HTMLElement;
    const event = { clientX: 50, clientY: 50 } as MouseEvent;
    const ndc = getNDC(event, mockEl);
    expect(ndc.x).toBe(0);
    expect(ndc.y).toBe(0);
  });

  it("converts top-left to (-1, 1)", () => {
    const mockEl = {
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }),
    } as HTMLElement;
    const event = { clientX: 0, clientY: 0 } as MouseEvent;
    const ndc = getNDC(event, mockEl);
    expect(ndc.x).toBeCloseTo(-1);
    expect(ndc.y).toBeCloseTo(1);
  });
});

describe("raycastFromMouse", () => {
  it("detects sphere at center", () => {
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 16, 16),
      new THREE.MeshBasicMaterial()
    );
    sphere.position.set(0, 0, 0);

    const ndc = new THREE.Vector2(0, 0);
    const hits = raycastFromMouse(camera, ndc, [sphere]);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].object).toBe(sphere);
  });

  it("misses sphere at edge", () => {
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 16, 16),
      new THREE.MeshBasicMaterial()
    );

    const ndc = new THREE.Vector2(0.9, 0.9);
    const hits = raycastFromMouse(camera, ndc, [sphere]);
    expect(hits.length).toBe(0);
  });
});

describe("raycastObject", () => {
  it("returns intersection or null", () => {
    const camera = new THREE.PerspectiveCamera();
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
    const hit = raycastObject(camera, new THREE.Vector2(0, 0), mesh);
    expect(hit).not.toBeNull();
    expect(hit!.distance).toBeCloseTo(4.5, 1);
  });
});
