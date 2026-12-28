import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { createMaterials, MATERIAL_INFO } from "./materials";

describe("createMaterials", () => {
  it("creates all material types", () => {
    const mats = createMaterials();
    expect(Object.keys(mats).length).toBeGreaterThanOrEqual(8);
  });

  it("basic material has no lighting", () => {
    const mats = createMaterials();
    expect(mats.basic).toBeInstanceOf(THREE.MeshBasicMaterial);
  });

  it("standard material has roughness/metalness", () => {
    const mats = createMaterials();
    const std = mats.standard as THREE.MeshStandardMaterial;
    expect(std.roughness).toBeDefined();
    expect(std.metalness).toBeDefined();
  });

  it("physical material has clearcoat", () => {
    const mats = createMaterials();
    const phys = mats.physical as THREE.MeshPhysicalMaterial;
    expect(phys.clearcoat).toBe(1.0);
  });
});

describe("MATERIAL_INFO", () => {
  it("documents all common materials", () => {
    expect(MATERIAL_INFO.MeshStandardMaterial.use).toContain("PBR");
    expect(MATERIAL_INFO.MeshBasicMaterial.lighting).toBe(false);
  });
});
