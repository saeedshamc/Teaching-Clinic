import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { createPBRMaterial, PBR_PRESETS, getPreset } from "./pbr";

describe("createPBRMaterial", () => {
  it("creates MeshPhysicalMaterial", () => {
    const mat = createPBRMaterial({ color: 0xff0000, metalness: 0.5, roughness: 0.5 });
    expect(mat).toBeInstanceOf(THREE.MeshPhysicalMaterial);
  });

  it("sets clearcoat for car paint", () => {
    const mat = createPBRMaterial(PBR_PRESETS.carPaint);
    expect(mat.clearcoat).toBe(1.0);
  });

  it("sets transmission for glass", () => {
    const mat = createPBRMaterial(PBR_PRESETS.glass);
    expect(mat.transmission).toBe(1.0);
  });
});

describe("PBR_PRESETS", () => {
  it("has all expected presets", () => {
    expect(PBR_PRESETS.plastic).toBeDefined();
    expect(PBR_PRESETS.metal).toBeDefined();
    expect(PBR_PRESETS.glass).toBeDefined();
    expect(PBR_PRESETS.carPaint).toBeDefined();
  });

  it("metal has metalness=1", () => {
    expect(PBR_PRESETS.metal.metalness).toBe(1.0);
  });

  it("rubber has high roughness", () => {
    expect(PBR_PRESETS.rubber.roughness).toBeGreaterThan(0.8);
  });

  it("glass has transmission", () => {
    expect(PBR_PRESETS.glass.transmission).toBe(1.0);
  });
});

describe("getPreset", () => {
  it("returns preset params", () => {
    const p = getPreset("gold");
    expect(p.color).toBe(0xffd700);
    expect(p.metalness).toBe(1.0);
  });
});
