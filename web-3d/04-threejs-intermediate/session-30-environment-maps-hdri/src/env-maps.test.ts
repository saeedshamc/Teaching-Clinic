import { describe, it, expect, vi } from "vitest";
import * as THREE from "three";
import { applyEnvironment } from "./env-maps";

describe("applyEnvironment", () => {
  it("sets scene.environment", () => {
    const scene = new THREE.Scene();
    const tex = new THREE.Texture();
    applyEnvironment(scene, tex, 1.0);
    expect(scene.environment).toBe(tex);
  });

  it("sets environmentIntensity", () => {
    const scene = new THREE.Scene();
    applyEnvironment(scene, new THREE.Texture(), 0.5);
    expect(scene.environmentIntensity).toBe(0.5);
  });
});
