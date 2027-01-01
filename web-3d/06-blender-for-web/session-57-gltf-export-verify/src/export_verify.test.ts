import { describe, it, expect } from "vitest";
import { checkExportSettings, verifyThreeJSModel, EXPORT_SETTINGS } from "./export_verify";

describe("EXPORT_SETTINGS", () => {
  it("has correct defaults", () => {
    expect(EXPORT_SETTINGS.format).toBe("GLB");
    expect(EXPORT_SETTINGS.export_yup).toBe(true);
    expect(EXPORT_SETTINGS.export_cameras).toBe(false);
    expect(EXPORT_SETTINGS.export_lights).toBe(false);
  });
});

describe("checkExportSettings", () => {
  it("passes good settings", () => {
    const result = checkExportSettings({
      export_apply: true,
      export_yup: true,
      export_texcoords: true,
      export_cameras: false,
      export_lights: false,
    });
    expect(result.webReady).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  it("flags bad settings", () => {
    const result = checkExportSettings({
      export_apply: false,
      export_yup: false,
      export_cameras: true,
      export_lights: true,
    });
    expect(result.webReady).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
    expect(result.recommendations.length).toBeGreaterThan(0);
  });
});

describe("verifyThreeJSModel", () => {
  it("passes valid model", () => {
    const result = verifyThreeJSModel({
      meshes: 5,
      materials: 3,
      textures: 2,
      animations: 1,
      boundingBox: { min: [-1, -1, -1], max: [1, 1, 1] },
    });
    expect(result.valid).toBe(true);
  });

  it("flags empty model", () => {
    const result = verifyThreeJSModel({
      meshes: 0,
      materials: 0,
      textures: 0,
      animations: 0,
      boundingBox: { min: [0, 0, 0], max: [0, 0, 0] },
    });
    expect(result.valid).toBe(false);
  });

  it("flags too large model", () => {
    const result = verifyThreeJSModel({
      meshes: 1,
      materials: 1,
      textures: 1,
      animations: 0,
      boundingBox: { min: [-2000, -2000, -2000], max: [2000, 2000, 2000] },
    });
    expect(result.issues.some(i => i.includes("too large"))).toBe(true);
  });
});
