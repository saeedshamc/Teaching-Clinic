import { describe, it, expect } from "vitest";
import { validateBlenderScript, BLENDER_CONCEPTS, EXPORT_CHECKLIST } from "./blender-basics";

describe("validateBlenderScript", () => {
  it("validates the provided script", () => {
    const result = validateBlenderScript();
    expect(result.usesBpy).toBe(true);
    expect(result.hasMain).toBe(true);
    expect(result.hasExport).toBe(true);
    expect(result.hasClear).toBe(true);
    expect(result.hasVerify).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
});

describe("BLENDER_CONCEPTS", () => {
  it("has all major concepts", () => {
    expect(BLENDER_CONCEPTS["3D Viewport"]).toBeDefined();
    expect(BLENDER_CONCEPTS["Outliner"]).toBeDefined();
    expect(BLENDER_CONCEPTS["Shader Editor"]).toBeDefined();
  });

  it("each concept has description and web relevance", () => {
    for (const concept of Object.values(BLENDER_CONCEPTS)) {
      expect(concept.description).toBeTruthy();
      expect(concept.webRelevance).toBeTruthy();
    }
  });
});

describe("EXPORT_CHECKLIST", () => {
  it("has critical items marked", () => {
    const critical = EXPORT_CHECKLIST.filter(c => c.critical);
    expect(critical.length).toBeGreaterThan(3);
  });

  it("includes glTF export item", () => {
    const gltfItem = EXPORT_CHECKLIST.find(c => c.item.includes("glTF") || c.item.includes("Three.js"));
    expect(gltfItem).toBeDefined();
  });
});
