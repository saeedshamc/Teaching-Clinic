import { describe, it, expect } from "vitest";
import { ZUSTAND_PATTERNS, STATE_COMPARISON, THREE_D_STATE, BEST_PRACTICES } from "./zustand";

describe("ZUSTAND_PATTERNS", () => {
  it("has basic store pattern", () => {
    expect(ZUSTAND_PATTERNS.basicStore).toContain("create");
    expect(ZUSTAND_PATTERNS.basicStore).toContain("SceneState");
    expect(ZUSTAND_PATTERNS.basicStore).toContain("selectedObject");
  });

  it("has persistent store pattern", () => {
    expect(ZUSTAND_PATTERNS.persistentStore).toContain("persist");
    expect(ZUSTAND_PATTERNS.persistentStore).toContain("SettingsState");
  });

  it("has selector store pattern", () => {
    expect(ZUSTAND_PATTERNS.selectorStore).toContain("selector");
    expect(ZUSTAND_PATTERNS.selectorStore).toContain("useInventoryStore");
  });
});

describe("STATE_COMPARISON", () => {
  it("has zustand info", () => {
    expect(STATE_COMPARISON.zustand.bundleSize).toContain("1KB");
    expect(STATE_COMPARISON.zustand.bestFor).toContain("Most React");
  });

  it("has context info", () => {
    expect(STATE_COMPARISON.context.bundleSize).toContain("0KB");
    expect(STATE_COMPARISON.context.bestFor).toContain("Simple");
  });

  it("has redux info", () => {
    expect(STATE_COMPARISON.redux.bundleSize).toContain("10KB");
    expect(STATE_COMPARISON.redux.bestFor).toContain("Complex");
  });
});

describe("THREE_D_STATE", () => {
  it("has selection state", () => {
    expect(THREE_D_STATE.selection).toContain("selectedId");
    expect(THREE_D_STATE.selection).toContain("hoveredId");
  });

  it("has camera state", () => {
    expect(THREE_D_STATE.camera).toContain("position");
    expect(THREE_D_STATE.camera).toContain("target");
  });

  it("has animation state", () => {
    expect(THREE_D_STATE.animation).toContain("isPlaying");
    expect(THREE_D_STATE.animation).toContain("currentTime");
  });
});

describe("BEST_PRACTICES", () => {
  it("has selector practice", () => {
    const practice = BEST_PRACTICES.find(p => p.practice.includes("selectors"));
    expect(practice).toBeDefined();
    expect(practice?.example).toContain("useStore");
  });

  it("has refs practice", () => {
    const practice = BEST_PRACTICES.find(p => p.practice.includes("refs"));
    expect(practice).toBeDefined();
    expect(practice?.example).toContain("useRef");
  });

  it("has persist practice", () => {
    const practice = BEST_PRACTICES.find(p => p.practice.includes("persist"));
    expect(practice).toBeDefined();
    expect(practice?.example).toContain("persist");
  });
});
