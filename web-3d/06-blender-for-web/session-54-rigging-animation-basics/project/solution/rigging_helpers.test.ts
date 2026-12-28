import { describe, it, expect } from "vitest";
import { validateRiggingScript, BONE_NAMING, EXPORT_MODES } from "./rigging_helpers";

describe("validateRiggingScript", () => {
  it("validates rigging script", () => {
    const result = validateRiggingScript();
    expect(result.hasArmature).toBe(true);
    expect(result.hasKeyframes).toBe(true);
    expect(result.hasShapeKeys).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
});

describe("BONE_NAMING", () => {
  it("has standard bones", () => {
    expect(BONE_NAMING.Hips).toBeDefined();
    expect(BONE_NAMING.Head).toBeDefined();
    expect(BONE_NAMING["Arm.L"]).toBeDefined();
  });
});

describe("EXPORT_MODES", () => {
  it("has all export modes", () => {
    expect(EXPORT_MODES.ACTIONS).toBeDefined();
    expect(EXPORT_MODES.SCENE).toBeDefined();
  });
});
