import { describe, it, expect } from "vitest";
import { R3F_HOOKS, HOOK_PATTERNS, HOOK_GUIDE, HOOK_MISTAKES } from "./hooks";

describe("R3F_HOOKS", () => {
  it("has useFrame hook", () => {
    expect(R3F_HOOKS.useFrame.signature).toContain("useFrame");
    expect(R3F_HOOKS.useFrame.description).toContain("frame");
  });

  it("has useThree hook", () => {
    expect(R3F_HOOKS.useThree.signature).toContain("useThree");
    expect(R3F_HOOKS.useThree.returns.camera).toBe("THREE.Camera");
  });

  it("has useLoader hook", () => {
    expect(R3F_HOOKS.useLoader.signature).toContain("useLoader");
    expect(R3F_HOOKS.useLoader.description).toContain("Suspense");
  });
});

describe("HOOK_PATTERNS", () => {
  it("has animation pattern", () => {
    expect(HOOK_PATTERNS.animation).toContain("useFrame");
    expect(HOOK_PATTERNS.animation).toContain("delta");
  });

  it("has camera control pattern", () => {
    expect(HOOK_PATTERNS.cameraControl).toContain("useThree");
    expect(HOOK_PATTERNS.cameraControl).toContain("camera");
  });

  it("has asset loading pattern", () => {
    expect(HOOK_PATTERNS.assetLoading).toContain("useLoader");
    expect(HOOK_PATTERNS.assetLoading).toContain("Suspense");
  });
});

describe("HOOK_GUIDE", () => {
  it("has usage guide for useFrame", () => {
    expect(HOOK_GUIDE.useFrame.when).toContain("frame");
    expect(HOOK_GUIDE.useFrame.frequency).toContain("Every frame");
  });

  it("has usage guide for useThree", () => {
    expect(HOOK_GUIDE.useThree.when).toContain("scene");
    expect(HOOK_GUIDE.useThree.when).toContain("camera");
  });

  it("has usage guide for useLoader", () => {
    expect(HOOK_GUIDE.useLoader.when).toContain("Load");
    expect(HOOK_GUIDE.useLoader.alternatives).toContain("useGLTF");
  });
});

describe("HOOK_MISTAKES", () => {
  it("has useFrame outside Canvas mistake", () => {
    const mistake = HOOK_MISTAKES.find(m => m.mistake.includes("useFrame"));
    expect(mistake).toBeDefined();
    expect(mistake?.solution).toContain("Canvas");
  });

  it("has state update mistake", () => {
    const mistake = HOOK_MISTAKES.find(m => m.mistake.includes("state"));
    expect(mistake).toBeDefined();
    expect(mistake?.solution).toContain("refs");
  });

  it("has delta mistake", () => {
    const mistake = HOOK_MISTAKES.find(m => m.mistake.includes("delta"));
    expect(mistake).toBeDefined();
    expect(mistake?.solution).toContain("delta");
  });
});
