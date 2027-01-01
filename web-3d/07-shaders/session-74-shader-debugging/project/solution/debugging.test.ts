import { describe, it, expect } from "vitest";
import { DEBUG_VISUALIZATIONS, DEBUG_HELPERS, SHADER_ERRORS, VALIDATION_CHECKLIST, DEBUG_WORKFLOW } from "./debugging";

describe("DEBUG_VISUALIZATIONS", () => {
  it("has normal visualization", () => {
    expect(DEBUG_VISUALIZATIONS.normals.code).toContain("vNormal");
    expect(DEBUG_VISUALIZATIONS.normals.purpose).toContain("normal");
  });

  it("has UV visualization", () => {
    expect(DEBUG_VISUALIZATIONS.uv.code).toContain("vUv");
  });

  it("has position visualization", () => {
    expect(DEBUG_VISUALIZATIONS.position.code).toContain("vPosition");
  });
});

describe("DEBUG_HELPERS", () => {
  it("visualizes vec3 varying", () => {
    const code = DEBUG_HELPERS.visualizeVarying("vNormal", "vec3");
    expect(code).toContain("vNormal");
    expect(code).toContain("0.5 + 0.5");
  });

  it("visualizes float varying", () => {
    const code = DEBUG_HELPERS.visualizeVarying("vHeight", "float");
    expect(code).toContain("vec3(vHeight)");
  });

  it("has NaN check", () => {
    expect(DEBUG_HELPERS.checkNaN).toContain("isnan");
    expect(DEBUG_HELPERS.checkNaN).toContain("isinf");
  });
});

describe("SHADER_ERRORS", () => {
  it("has black screen error", () => {
    expect(SHADER_ERRORS.blackScreen.causes.length).toBeGreaterThan(0);
    expect(SHADER_ERRORS.blackScreen.solutions.length).toBeGreaterThan(0);
  });

  it("has flickering error", () => {
    expect(SHADER_ERRORS.flickering.causes.some(c => c.includes("Precision"))).toBe(true);
  });

  it("has compilation error", () => {
    expect(SHADER_ERRORS.compilationError.causes.some(c => c.includes("Syntax"))).toBe(true);
  });
});

describe("VALIDATION_CHECKLIST", () => {
  it("has critical checks", () => {
    const critical = VALIDATION_CHECKLIST.filter(c => c.critical);
    expect(critical.length).toBeGreaterThan(5);
  });

  it("includes gl_Position check", () => {
    expect(VALIDATION_CHECKLIST.some(c => c.item.includes("gl_Position"))).toBe(true);
  });
});

describe("DEBUG_WORKFLOW", () => {
  it("has ordered steps", () => {
    expect(DEBUG_WORKFLOW[0].step).toBe(1);
    expect(DEBUG_WORKFLOW[DEBUG_WORKFLOW.length - 1].step).toBe(DEBUG_WORKFLOW.length);
  });

  it("starts with console check", () => {
    expect(DEBUG_WORKFLOW[0].action).toContain("console");
  });
});
