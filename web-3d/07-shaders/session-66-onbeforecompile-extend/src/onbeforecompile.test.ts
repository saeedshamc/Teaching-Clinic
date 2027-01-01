import { describe, it, expect } from "vitest";
import { INJECTION_POINTS, checkCompatibility, EFFECT_INJECTION_POINTS, ONBEFORECOMPILE_PATTERNS } from "./onbeforecompile";
import * as THREE from "three";

describe("INJECTION_POINTS", () => {
  it("has vertex injection points", () => {
    expect(INJECTION_POINTS.vertex.begin_vertex).toContain("begin_vertex");
    expect(INJECTION_POINTS.vertex.project_vertex).toContain("project_vertex");
  });

  it("has fragment injection points", () => {
    expect(INJECTION_POINTS.fragment.map_fragment).toContain("map_fragment");
    expect(INJECTION_POINTS.fragment.emissivemap_fragment).toContain("emissive");
  });
});

describe("checkCompatibility", () => {
  it("passes for MeshStandardMaterial", () => {
    const mat = new THREE.MeshStandardMaterial();
    const result = checkCompatibility(mat);
    expect(result.compatible).toBe(true);
  });

  it("flags RawShaderMaterial", () => {
    const mat = new THREE.RawShaderMaterial({
      vertexShader: "void main() {}",
      fragmentShader: "void main() {}",
    });
    const result = checkCompatibility(mat);
    expect(result.compatible).toBe(false);
    expect(result.issues.some(i => i.includes("RawShaderMaterial"))).toBe(true);
  });

  it("flags PointsMaterial", () => {
    const mat = new THREE.PointsMaterial();
    const result = checkCompatibility(mat);
    expect(result.compatible).toBe(false);
  });
});

describe("EFFECT_INJECTION_POINTS", () => {
  it("maps effects to chunks", () => {
    expect(EFFECT_INJECTION_POINTS.displacement).toContain("begin_vertex");
    expect(EFFECT_INJECTION_POINTS.colorTint).toContain("color_fragment");
    expect(EFFECT_INJECTION_POINTS.emissive).toContain("emissive");
  });
});

describe("ONBEFORECOMPILE_PATTERNS", () => {
  it("has fresnel pattern", () => {
    expect(ONBEFORECOMPILE_PATTERNS.fresnel.vertexShader).toContain("vViewPosition");
    expect(ONBEFORECOMPILE_PATTERNS.fresnel.fragmentShader).toContain("fresnel");
  });
});
