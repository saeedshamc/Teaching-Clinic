import { describe, it, expect } from "vitest";
import { LEVA_CONTROLS, LEVA_PATTERNS, LEVA_ZUSTAND, LEVA_PERFORMANCE } from "./leva";

describe("LEVA_CONTROLS", () => {
  it("has number control", () => {
    expect(LEVA_CONTROLS.number.type).toBe("number");
    expect(LEVA_CONTROLS.number.params).toContain("min");
    expect(LEVA_CONTROLS.number.params).toContain("max");
  });

  it("has color control", () => {
    expect(LEVA_CONTROLS.color.type).toBe("color");
  });

  it("has boolean control", () => {
    expect(LEVA_CONTROLS.boolean.type).toBe("boolean");
  });

  it("has select control", () => {
    expect(LEVA_CONTROLS.select.type).toBe("select");
    expect(LEVA_CONTROLS.select.params).toContain("options");
  });

  it("has vector3 control", () => {
    expect(LEVA_CONTROLS.vector3.type).toBe("vector3");
  });

  it("has folder control", () => {
    expect(LEVA_CONTROLS.folder.type).toBe("folder");
    expect(LEVA_CONTROLS.folder.params).toContain("label");
  });
});

describe("LEVA_PATTERNS", () => {
  it("has basic usage pattern", () => {
    expect(LEVA_PATTERNS.basic).toContain("useControls");
    expect(LEVA_PATTERNS.basic).toContain("intensity");
  });

  it("has folders pattern", () => {
    expect(LEVA_PATTERNS.folders).toContain("lighting");
    expect(LEVA_PATTERNS.folders).toContain("material");
  });

  it("has custom render pattern", () => {
    expect(LEVA_PATTERNS.customRender).toContain("Leva");
    expect(LEVA_PATTERNS.customRender).toContain("collapsed");
  });

  it("has schema pattern", () => {
    expect(LEVA_PATTERNS.schema).toContain("schema");
    expect(LEVA_PATTERNS.schema).toContain("position");
  });
});

describe("LEVA_ZUSTAND", () => {
  it("has zustand integration", () => {
    expect(LEVA_ZUSTAND).toContain("create");
    expect(LEVA_ZUSTAND).toContain("useControls");
    expect(LEVA_ZUSTAND).toContain("onChange");
  });
});

describe("LEVA_PERFORMANCE", () => {
  it("has development note", () => {
    expect(LEVA_PERFORMANCE.some(p => p.note.includes("development"))).toBe(true);
  });

  it("has all notes with reasons", () => {
    for (const note of LEVA_PERFORMANCE) {
      expect(note.note).toBeDefined();
      expect(note.reason).toBeDefined();
    }
  });
});
