import { describe, it, expect } from "vitest";
import { validateGeoNodesScript, GEO_NODES, PROC_PATTERNS } from "./geo_nodes_helpers";

describe("validateGeoNodesScript", () => {
  it("validates geometry nodes script", () => {
    const result = validateGeoNodesScript();
    expect(result.hasNodeGroups).toBe(true);
    expect(result.hasDistribute).toBe(true);
    expect(result.hasInstance).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
});

describe("GEO_NODES", () => {
  it("has common nodes", () => {
    expect(GEO_NODES.DistributePointsOnFaces).toBeDefined();
    expect(GEO_NODES.InstanceOnPoints).toBeDefined();
    expect(GEO_NODES.CurveToPoints).toBeDefined();
  });
});

describe("PROC_PATTERNS", () => {
  it("has procedural patterns", () => {
    expect(PROC_PATTERNS.scatter).toBeDefined();
    expect(PROC_PATTERNS.fence).toBeDefined();
    expect(PROC_PATTERNS.terrain).toBeDefined();
  });
});
