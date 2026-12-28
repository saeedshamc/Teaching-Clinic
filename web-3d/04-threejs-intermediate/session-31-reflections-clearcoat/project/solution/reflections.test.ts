import { describe, it, expect } from "vitest";
import * as THREE from "three";
import {
  createCarPaint, createChrome, createMirror, createGlass,
  createCeramic, createLacquer, setEnvIntensity,
} from "./reflections";

describe("Material factories", () => {
  it("car paint has clearcoat", () => {
    const mat = createCarPaint(0xcc0000);
    expect(mat.clearcoat).toBe(1.0);
    expect(mat.metalness).toBe(0.3);
  });

  it("chrome is fully metallic", () => {
    const mat = createChrome();
    expect(mat.metalness).toBe(1.0);
    expect(mat.roughness).toBeLessThan(0.1);
  });

  it("glass has transmission", () => {
    const mat = createGlass();
    expect(mat.transmission).toBeGreaterThan(0.5);
    expect(mat.thickness).toBeGreaterThan(0);
  });

  it("ceramic has moderate clearcoat", () => {
    const mat = createCeramic(0x3366cc);
    expect(mat.clearcoat).toBeGreaterThan(0.5);
    expect(mat.clearcoat).toBeLessThan(1.0);
  });
});

describe("setEnvIntensity", () => {
  it("sets envMapIntensity", () => {
    const mat = new THREE.MeshStandardMaterial();
    setEnvIntensity(mat, 2.0);
    expect(mat.envMapIntensity).toBe(2.0);
  });
});
