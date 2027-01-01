import { describe, it, expect } from "vitest";
import { R3F_PATTERNS, R3F_VS_THREE, CANVAS_PRESETS, COMMON_MISTAKES } from "./r3f";

describe("R3F_PATTERNS", () => {
  it("has basic scene pattern", () => {
    expect(R3F_PATTERNS.basicScene).toContain("Canvas");
    expect(R3F_PATTERNS.basicScene).toContain("mesh");
    expect(R3F_PATTERNS.basicScene).toContain("OrbitControls");
  });

  it("has stateful scene pattern", () => {
    expect(R3F_PATTERNS.statefulScene).toContain("useState");
    expect(R3F_PATTERNS.statefulScene).toContain("useFrame");
    expect(R3F_PATTERNS.statefulScene).toContain("onClick");
  });

  it("has model loader pattern", () => {
    expect(R3F_PATTERNS.modelLoader).toContain("useGLTF");
    expect(R3F_PATTERNS.modelLoader).toContain("primitive");
  });
});

describe("R3F_VS_THREE", () => {
  it("compares declarative vs imperative", () => {
    expect(R3F_VS_THREE.declarative.r3f).toContain("declarative");
    expect(R3F_VS_THREE.declarative.three).toContain("Imperative");
  });

  it("compares state management", () => {
    expect(R3F_VS_THREE.state.r3f).toContain("React state");
    expect(R3F_VS_THREE.state.three.toLowerCase()).toContain("manual");
  });

  it("compares lifecycle", () => {
    expect(R3F_VS_THREE.lifecycle.r3f).toContain("useFrame");
    expect(R3F_VS_THREE.lifecycle.three).toContain("animate loop");
  });
});

describe("CANVAS_PRESETS", () => {
  it("has default preset", () => {
    expect(CANVAS_PRESETS.default.camera.position).toEqual([5, 5, 5]);
    expect(CANVAS_PRESETS.default.shadows).toBe(true);
  });

  it("has performance preset", () => {
    expect(CANVAS_PRESETS.performance.shadows).toBe(false);
    expect(CANVAS_PRESETS.performance.dpr).toBe(1);
  });

  it("has quality preset", () => {
    expect(CANVAS_PRESETS.quality.dpr).toEqual([1, 2]);
    expect(CANVAS_PRESETS.quality.shadows).toBe(true);
  });
});

describe("COMMON_MISTAKES", () => {
  it("has performance mistakes", () => {
    const mistakes = COMMON_MISTAKES.map(m => m.mistake);
    expect(mistakes.some(m => m.includes("every render"))).toBe(true);
    expect(mistakes.some(m => m.includes("state every frame"))).toBe(true);
  });

  it("has solutions", () => {
    for (const mistake of COMMON_MISTAKES) {
      expect(mistake.solution).toBeDefined();
      expect(mistake.solution.length).toBeGreaterThan(10);
    }
  });
});
