import { describe, it, expect } from "vitest";
import { createFresnelEffect, createDissolveEffect, createRevealEffect, validateFresnelParams, validateDissolveParams, FRESNEL_FRAGMENT, DISSOLVE_FRAGMENT } from "./effects";

describe("createFresnelEffect", () => {
  it("creates fresnel config", () => {
    const effect = createFresnelEffect({ color: [1, 0.5, 0], power: 3 });
    expect(effect.vertexShader).toContain("vViewPosition");
    expect(effect.fragmentShader).toContain("fresnel");
    expect(effect.uniforms.fresnelPower.value).toBe(3);
  });
});

describe("createDissolveEffect", () => {
  it("creates dissolve config", () => {
    const effect = createDissolveEffect({
      progress: 0.5,
      edgeColor: [1, 0, 0],
      edgeWidth: 0.1,
    });
    expect(effect.fragmentShader).toContain("discard");
    expect(effect.fragmentShader).toContain("dissolveEdge");
    expect(effect.uniforms.dissolveProgress.value).toBe(0.5);
  });
});

describe("createRevealEffect", () => {
  it("creates reveal config", () => {
    const effect = createRevealEffect({
      progress: 0.5,
      color: [0, 1, 0],
      softness: 0.1,
    });
    expect(effect.fragmentShader).toContain("revealProgress");
    expect(effect.fragmentShader).toContain("smoothstep");
  });
});

describe("validateFresnelParams", () => {
  it("passes valid params", () => {
    const issues = validateFresnelParams({ color: [1, 0, 0], power: 3 });
    expect(issues).toHaveLength(0);
  });

  it("flags invalid power", () => {
    const issues = validateFresnelParams({ color: [1, 0, 0], power: 0 });
    expect(issues.some(i => i.includes("Power"))).toBe(true);
  });

  it("flags invalid color", () => {
    const issues = validateFresnelParams({ color: [2, 0, 0], power: 3 });
    expect(issues.some(i => i.includes("Color"))).toBe(true);
  });
});

describe("validateDissolveParams", () => {
  it("passes valid params", () => {
    const issues = validateDissolveParams({ progress: 0.5, edgeColor: [1, 0, 0], edgeWidth: 0.1 });
    expect(issues).toHaveLength(0);
  });

  it("flags invalid progress", () => {
    const issues = validateDissolveParams({ progress: 1.5, edgeColor: [1, 0, 0], edgeWidth: 0.1 });
    expect(issues.some(i => i.includes("Progress"))).toBe(true);
  });
});

describe("shader chunks", () => {
  it("fresnel fragment has pow and dot", () => {
    expect(FRESNEL_FRAGMENT).toContain("pow");
    expect(FRESNEL_FRAGMENT).toContain("dot");
  });

  it("dissolve fragment has discard and smoothstep", () => {
    expect(DISSOLVE_FRAGMENT).toContain("discard");
    expect(DISSOLVE_FRAGMENT).toContain("smoothstep");
  });
});
