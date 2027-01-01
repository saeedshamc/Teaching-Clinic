import { describe, it, expect } from "vitest";
import { POSTPROCESSING_EFFECTS, POSTPROCESSING_PATTERNS, PERFORMANCE_NOTES } from "./postprocessing";

describe("POSTPROCESSING_EFFECTS", () => {
  it("has bloom effect", () => {
    expect(POSTPROCESSING_EFFECTS.bloom.name).toBe("Bloom");
    expect(POSTPROCESSING_EFFECTS.bloom.props).toContain("intensity");
  });

  it("has depth of field", () => {
    expect(POSTPROCESSING_EFFECTS.depthOfField.name).toContain("Depth");
    expect(POSTPROCESSING_EFFECTS.depthOfField.props).toContain("focusDistance");
  });

  it("has noise effect", () => {
    expect(POSTPROCESSING_EFFECTS.noise.component).toBe("Noise");
  });

  it("has vignette effect", () => {
    expect(POSTPROCESSING_EFFECTS.vignette.props).toContain("darkness");
  });

  it("has chromatic aberration", () => {
    expect(POSTPROCESSING_EFFECTS.chromaticAberration.props).toContain("offset");
  });

  it("has glitch effect", () => {
    expect(POSTPROCESSING_EFFECTS.glitch.props).toContain("delay");
    expect(POSTPROCESSING_EFFECTS.glitch.props).toContain("duration");
  });

  it("has pixelation effect", () => {
    expect(POSTPROCESSING_EFFECTS.pixelation.props).toContain("granularity");
  });
});

describe("POSTPROCESSING_PATTERNS", () => {
  it("has basic pattern", () => {
    expect(POSTPROCESSING_PATTERNS.basic).toContain("EffectComposer");
    expect(POSTPROCESSING_PATTERNS.basic).toContain("Bloom");
  });

  it("has SMAA pattern", () => {
    expect(POSTPROCESSING_PATTERNS.withSMAA).toContain("SMAA");
    expect(POSTPROCESSING_PATTERNS.withSMAA).toContain("multisampling={0}");
  });

  it("has performance pattern", () => {
    expect(POSTPROCESSING_PATTERNS.performance).toContain("isMobile");
    expect(POSTPROCESSING_PATTERNS.performance).toContain("postprocessing");
  });
});

describe("PERFORMANCE_NOTES", () => {
  it("has bloom performance note", () => {
    expect(PERFORMANCE_NOTES.some(n => n.note.includes("Bloom"))).toBe(true);
  });

  it("has DOF performance note", () => {
    expect(PERFORMANCE_NOTES.some(n => n.note.includes("DepthOfField"))).toBe(true);
  });

  it("has mobile note", () => {
    expect(PERFORMANCE_NOTES.some(n => n.note.includes("mobile"))).toBe(true);
  });

  it("has all notes with impact", () => {
    for (const note of PERFORMANCE_NOTES) {
      expect(note.note).toBeDefined();
      expect(note.impact).toBeDefined();
    }
  });
});
