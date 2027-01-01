import { describe, it, expect } from "vitest";
import { DREI_CATEGORIES, DREI_EXAMPLES, PERFORMANCE_TIPS } from "./drei";

describe("DREI_CATEGORIES", () => {
  it("has all categories", () => {
    expect(DREI_CATEGORIES.controls).toBeDefined();
    expect(DREI_CATEGORIES.loaders).toBeDefined();
    expect(DREI_CATEGORIES.helpers).toBeDefined();
    expect(DREI_CATEGORIES.environments).toBeDefined();
    expect(DREI_CATEGORIES.effects).toBeDefined();
    expect(DREI_CATEGORIES.physics).toBeDefined();
  });

  it("controls has OrbitControls", () => {
    expect(DREI_CATEGORIES.controls.helpers).toContain("OrbitControls");
  });

  it("loaders has useGLTF", () => {
    expect(DREI_CATEGORIES.loaders.helpers).toContain("useGLTF");
  });
});

describe("DREI_EXAMPLES", () => {
  it("has orbit controls example", () => {
    expect(DREI_EXAMPLES.orbitControls).toContain("OrbitControls");
    expect(DREI_EXAMPLES.orbitControls).toContain("minDistance");
  });

  it("has useGLTF example", () => {
    expect(DREI_EXAMPLES.useGLTF).toContain("useGLTF");
    expect(DREI_EXAMPLES.useGLTF).toContain("preload");
  });

  it("has environment example", () => {
    expect(DREI_EXAMPLES.environment).toContain("Environment");
    expect(DREI_EXAMPLES.environment).toContain("Lightformer");
  });

  it("has contact shadows example", () => {
    expect(DREI_EXAMPLES.contactShadows).toContain("ContactShadows");
    expect(DREI_EXAMPLES.contactShadows).toContain("opacity");
  });

  it("has html example", () => {
    expect(DREI_EXAMPLES.html).toContain("Html");
    expect(DREI_EXAMPLES.html).toContain("distanceFactor");
  });

  it("has text example", () => {
    expect(DREI_EXAMPLES.text).toContain("Text");
    expect(DREI_EXAMPLES.text).toContain("fontSize");
  });
});

describe("PERFORMANCE_TIPS", () => {
  it("has preload tip", () => {
    expect(PERFORMANCE_TIPS.some(t => t.tip.includes("preload"))).toBe(true);
  });

  it("has contact shadows tip", () => {
    expect(PERFORMANCE_TIPS.some(t => t.tip.includes("ContactShadows"))).toBe(true);
  });

  it("has all tips with reasons", () => {
    for (const tip of PERFORMANCE_TIPS) {
      expect(tip.tip).toBeDefined();
      expect(tip.reason).toBeDefined();
    }
  });
});
