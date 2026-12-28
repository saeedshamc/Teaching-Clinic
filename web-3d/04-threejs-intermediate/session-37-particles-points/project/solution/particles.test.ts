import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { createParticleSystem, createPointsCloud, ParticleEmitter, createSnowEffect } from "./particles";

describe("createParticleSystem", () => {
  it("creates points with correct count", () => {
    const { points } = createParticleSystem({
      count: 100, size: 0.1, color: 0xffffff,
    });
    expect(points.geometry.attributes.position.count).toBe(100);
  });

  it("update moves particles", () => {
    const { points, update } = createParticleSystem({
      count: 10, size: 0.1, color: 0xffffff,
      velocity: { x: 0, y: -1, z: 0 },
    });
    const pos = points.geometry.attributes.position.array as Float32Array;
    const initialY = pos[1];
    update(0.1);
    expect(pos[1]).not.toBe(initialY);
  });

  it("respawns particles", () => {
    const { points, update } = createParticleSystem({
      count: 5, size: 0.1, color: 0xffffff,
      lifetime: 0.01, velocity: { x: 0, y: -1, z: 0 },
    });
    const pos = points.geometry.attributes.position.array as Float32Array;
    const initial = [...pos];
    update(1.0); // all particles die
    expect([...pos]).not.toEqual(initial); // positions changed
  });
});

describe("createPointsCloud", () => {
  it("creates points from positions", () => {
    const positions = new Float32Array([0,0,0, 1,1,1, 2,2,2]);
    const points = createPointsCloud(positions, { size: 0.1 });
    expect(points.geometry.attributes.position.count).toBe(3);
  });
});

describe("ParticleEmitter", () => {
  it("emits particles", () => {
    const emitter = new ParticleEmitter(100, 10);
    emitter.emit(new THREE.Vector3(), new THREE.Vector3(0,1,0), 5);
    expect(emitter.count).toBe(5);
  });

  it("respects max particles", () => {
    const emitter = new ParticleEmitter(10, 100);
    emitter.emit(new THREE.Vector3(), new THREE.Vector3(), 20);
    expect(emitter.count).toBe(10);
  });

  it("particles die over time", () => {
    const emitter = new ParticleEmitter(100, 0);
    emitter.emit(new THREE.Vector3(), new THREE.Vector3(0,0,0), 5);
    emitter.update(2.0); // life = 1.0, so all die
    expect(emitter.count).toBe(0);
  });
});

describe("createSnowEffect", () => {
  it("creates snow particles", () => {
    const snow = createSnowEffect(100, 50);
    expect(snow.geometry.attributes.position.count).toBe(100);
    expect(snow.userData.update).toBeDefined();
  });
});
