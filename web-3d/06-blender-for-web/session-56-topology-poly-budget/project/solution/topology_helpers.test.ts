import { describe, it, expect } from "vitest";
import { validateTopologyScript, checkBudget, calculateDecimateRatio, lodStrategy } from "./topology_helpers";

describe("validateTopologyScript", () => {
  it("validates topology script", () => {
    const result = validateTopologyScript();
    expect(result.hasAnalysis).toBe(true);
    expect(result.hasDecimate).toBe(true);
    expect(result.hasBudget).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
});

describe("checkBudget", () => {
  it("passes within budget", () => {
    const result = checkBudget("prop", 5000, 3000);
    expect(result.withinBudget).toBe(true);
  });

  it("fails over budget", () => {
    const result = checkBudget("prop", 50000, 30000);
    expect(result.withinBudget).toBe(false);
    expect(result.reductionNeeded).toBeDefined();
  });
});

describe("calculateDecimateRatio", () => {
  it("calculates correct ratio", () => {
    expect(calculateDecimateRatio(10000, 5000)).toBe(0.5);
    expect(calculateDecimateRatio(10000, 20000)).toBe(1.0);
  });
});

describe("lodStrategy", () => {
  it("generates LOD levels", () => {
    const result = lodStrategy("hero");
    expect(result.levels).toBe(3);
    expect(result.ratios.length).toBe(3);
    expect(result.distances.length).toBe(3);
  });
});
