import { describe, it, expect } from "vitest";
import * as THREE from "three";

describe("Scene structure", () => {
  it("creates valid scene with camera and renderer config", () => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e1a);
    scene.fog = new THREE.Fog(0x0a0e1a, 15, 50);

    const camera = new THREE.PerspectiveCamera(60, 16/9, 0.1, 100);
    camera.position.set(10, 8, 15);

    expect(scene.background).toBeInstanceOf(THREE.Color);
    expect(scene.fog).toBeInstanceOf(THREE.Fog);
    expect(camera.fov).toBe(60);
    expect(camera.position.x).toBe(10);
  });

  it("creates torus knot geometry", () => {
    const geo = new THREE.TorusKnotGeometry(1.5, 0.4, 200, 32, 2, 3);
    const pos = geo.attributes.position;
    expect(pos.count).toBeGreaterThan(1000);
    geo.dispose();
  });

  it("creates particle system", () => {
    const geo = new THREE.BufferGeometry();
    const count = 200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = Math.random() * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(geo, new THREE.PointsMaterial());
    expect(particles).toBeInstanceOf(THREE.Points);
    geo.dispose();
  });
});
