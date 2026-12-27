import { describe, it, expect } from "vitest";
import {
  validateAssetFile, validateLicenses, generateAssetsMd,
  shouldIgnore, DEFAULT_RULES,
} from "./asset-governance";

describe("validateAssetFile", () => {
  it("accepts a valid glb under limits", () => {
    const issues = validateAssetFile("models/chair.glb", 500_000);
    expect(issues.filter((i) => i.severity === "error")).toHaveLength(0);
  });
  it("rejects disallowed extension", () => {
    const issues = validateAssetFile("models/chair.max", 1000);
    expect(issues.some((i) => i.severity === "error" && i.message.includes("Extension"))).toBe(true);
  });
  it("rejects oversized files", () => {
    const issues = validateAssetFile("models/big.glb", 10 * 1024 * 1024);
    expect(issues.some((i) => i.message.includes("too large"))).toBe(true);
  });
  it("warns on large-but-allowed files", () => {
    const issues = validateAssetFile("textures/4k.png", 2 * 1024 * 1024);
    expect(issues.some((i) => i.severity === "warning" && i.message.includes("Large"))).toBe(true);
    expect(issues.some((i) => i.severity === "error")).toBe(false);
  });
  it("warns on non-kebab names", () => {
    const issues = validateAssetFile("models/My Chair!.glb", 1000);
    expect(issues.some((i) => i.message.includes("kebab-case"))).toBe(true);
  });
  it("allows shader files", () => {
    const issues = validateAssetFile("shaders/water.glsl", 2000);
    expect(issues.filter((i) => i.severity === "error")).toHaveLength(0);
  });
});

describe("validateLicenses", () => {
  it("flags missing license", () => {
    const issues = validateLicenses([{ path: "a.glb", bytes: 1, license: "unknown", source: "x", author: "y" }]);
    expect(issues.some((i) => i.severity === "error")).toBe(true);
  });
  it("warns on missing source", () => {
    const issues = validateLicenses([{ path: "a.glb", bytes: 1, license: "CC0", source: "", author: "y" }]);
    expect(issues.some((i) => i.severity === "warning" && i.message.includes("source"))).toBe(true);
  });
  it("requires author for CC-BY", () => {
    const issues = validateLicenses([{ path: "a.glb", bytes: 1, license: "CC-BY-4.0", source: "s", author: "" }]);
    expect(issues.some((i) => i.message.includes("CC-BY"))).toBe(true);
  });
  it("passes clean entries", () => {
    const issues = validateLicenses([
      { path: "a.glb", bytes: 1, license: "CC0", source: "https://x", author: "me" },
      { path: "b.glb", bytes: 1, license: "procedural", source: "generated", author: "me" },
    ]);
    expect(issues).toHaveLength(0);
  });
});

describe("generateAssetsMd", () => {
  it("produces a markdown table", () => {
    const md = generateAssetsMd([
      { path: "models/chair.glb", bytes: 102400, license: "CC0", source: "poly.pizza", author: "Qureator" },
    ]);
    expect(md).toContain("| File | License |");
    expect(md).toContain("chair.glb");
    expect(md).toContain("CC0");
    expect(md).toContain("100 KB");
  });
});

describe("shouldIgnore", () => {
  it("ignores node_modules and dist", () => {
    expect(shouldIgnore("node_modules/three/index.js")).toBe(true);
    expect(shouldIgnore("dist/assets/main.js")).toBe(true);
    expect(shouldIgnore("models/chair.glb")).toBe(false);
  });
  it("ignores env and logs", () => {
    expect(shouldIgnore(".env")).toBe(true);
    expect(shouldIgnore("debug.log")).toBe(true);
  });
  it("ignores blender backups", () => {
    expect(shouldIgnore("scene.blend1")).toBe(true);
  });
  it("handles windows paths", () => {
    expect(shouldIgnore("src\\dist\\file.js")).toBe(true);
  });
});
