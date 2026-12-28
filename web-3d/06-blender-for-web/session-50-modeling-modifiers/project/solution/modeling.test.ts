import { describe, it, expect } from "vitest";
import { validateModelingScript, checkPolygonBudget, WEB_MODIFIERS } from "./modeling";

describe("validateModelingScript", () => {
  it("validates modeling script", () => {
    const result = validateModelingScript();
    expect(result.hasFunctions).toBe(true);
    expect(result.hasModifiers).toBe(true);
    expect(result.hasExport).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
});

describe("WEB_MODIFIERS", () => {
  it("has common modifiers", () => {
    expect(WEB_MODIFIERS.BEVEL).toBeDefined();
    expect(WEB_MODIFIERS.ARRAY).toBeDefined();
    expect(WEB_MODIFIERS.SUBSURF).toBeDefined();
  });
});

describe("checkPolygonBudget", () => {
  it("passes within budget", () => {
    const result = checkPolygonBudget("prop", 5000, 3000);
    expect(result.withinBudget).toBe(true);
  });

  it("fails over budget", () => {
    const result = checkPolygonBudget("prop", 50000, 30000);
    expect(result.withinBudget).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
  });
});
