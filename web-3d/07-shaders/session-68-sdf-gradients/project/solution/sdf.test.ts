import { describe, it, expect } from "vitest";
import { sdSphereJS, sdBoxJS, SDF_PRIMITIVES, SDF_OPERATIONS } from "./sdf";

describe("sdSphereJS", () => {
  it("returns negative inside sphere", () => {
    const d = sdSphereJS(0, 0, 0, 1);
    expect(d).toBeLessThan(0);
  });

  it("returns positive outside sphere", () => {
    const d = sdSphereJS(2, 0, 0, 1);
    expect(d).toBeGreaterThan(0);
  });

  it("returns zero on surface", () => {
    const d = sdSphereJS(1, 0, 0, 1);
    expect(d).toBeCloseTo(0, 5);
  });
});

describe("sdBoxJS", () => {
  it("returns negative inside box", () => {
    const d = sdBoxJS(0, 0, 0, 1, 1, 1);
    expect(d).toBeLessThan(0);
  });

  it("returns positive outside box", () => {
    const d = sdBoxJS(2, 0, 0, 1, 1, 1);
    expect(d).toBeGreaterThan(0);
  });

  it("returns correct distance to face", () => {
    const d = sdBoxJS(1.5, 0, 0, 1, 1, 1);
    expect(d).toBeCloseTo(0.5, 5);
  });
});

describe("SDF_PRIMITIVES", () => {
  it("has sphere", () => {
    expect(SDF_PRIMITIVES.sphere).toContain("sdSphere");
    expect(SDF_PRIMITIVES.sphere).toContain("length");
  });

  it("has box", () => {
    expect(SDF_PRIMITIVES.box).toContain("sdBox");
    expect(SDF_PRIMITIVES.box).toContain("abs");
  });

  it("has torus", () => {
    expect(SDF_PRIMITIVES.torus).toContain("sdTorus");
  });
});

describe("SDF_OPERATIONS", () => {
  it("has union", () => {
    expect(SDF_OPERATIONS.union).toContain("min");
  });

  it("has subtraction", () => {
    expect(SDF_OPERATIONS.subtraction).toContain("max");
    expect(SDF_OPERATIONS.subtraction).toContain("-d2");
  });

  it("has smooth union", () => {
    expect(SDF_OPERATIONS.smoothUnion).toContain("mix");
    expect(SDF_OPERATIONS.smoothUnion).toContain("k");
  });
});
