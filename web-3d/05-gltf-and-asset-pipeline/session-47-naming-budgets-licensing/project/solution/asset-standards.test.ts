import { describe, it, expect } from "vitest";
import {
  validateFilename, checkBudget, licenseAllowsCommercial,
  validateManifest, ASSET_BUDGETS, LICENSE_TYPES,
} from "./asset-standards";

describe("validateFilename", () => {
  it("accepts good names", () => {
    expect(validateFilename("char_hero_lod0.glb").valid).toBe(true);
    expect(validateFilename("env_city_2k.ktx2").valid).toBe(true);
  });

  it("rejects spaces", () => {
    expect(validateFilename("my model.glb").valid).toBe(false);
  });

  it("rejects uppercase", () => {
    expect(validateFilename("Model.glb").valid).toBe(false);
  });

  it("rejects 'final' naming", () => {
    expect(validateFilename("model_final_final.glb").issues).toContain("Vague 'final' naming");
  });
});

describe("checkBudget", () => {
  it("passes within budget", () => {
    const result = checkBudget("hero-model", 2 * 1024 * 1024);
    expect(result.withinBudget).toBe(true);
  });

  it("fails oversized file", () => {
    const result = checkBudget("hero-model", 10 * 1024 * 1024);
    expect(result.withinBudget).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
  });

  it("fails too many files", () => {
    const result = checkBudget("hero-model", 1 * 1024 * 1024, 10);
    expect(result.withinBudget).toBe(false);
  });
});

describe("licenseAllowsCommercial", () => {
  it("CC0 allows commercial", () => {
    expect(licenseAllowsCommercial("CC0")).toBe(true);
  });

  it("CC-BY allows commercial", () => {
    expect(licenseAllowsCommercial("CC-BY")).toBe(true);
  });

  it("CC-BY-NC does not allow commercial", () => {
    expect(licenseAllowsCommercial("CC-BY-NC")).toBe(false);
  });

  it("Editorial does not allow commercial", () => {
    expect(licenseAllowsCommercial("Editorial")).toBe(false);
  });
});

describe("validateManifest", () => {
  it("validates complete entries", () => {
    const entries = [{
      path: "models/hero.glb",
      category: "hero-model",
      size: 1024,
      format: "glb",
      license: "CC0",
      source: "self",
      author: "me",
    }];
    expect(validateManifest(entries).valid).toBe(true);
  });

  it("flags missing fields", () => {
    const entries = [{
      path: "models/hero.glb",
      category: "hero-model",
      size: 1024,
      format: "glb",
      license: "",
      source: "",
      author: "",
    }];
    expect(validateManifest(entries).valid).toBe(false);
  });
});
