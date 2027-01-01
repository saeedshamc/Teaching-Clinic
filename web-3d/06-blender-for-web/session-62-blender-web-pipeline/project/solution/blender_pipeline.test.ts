import { describe, it, expect } from "vitest";
import { getPipeline, validatePipeline, generatePipelineScript, WEB_PIPELINE, CHARACTER_PIPELINE } from "./blender_pipeline";

describe("getPipeline", () => {
  it("returns web pipeline by default", () => {
    const pipeline = getPipeline("web");
    expect(pipeline).toEqual(WEB_PIPELINE);
  });

  it("returns character pipeline", () => {
    const pipeline = getPipeline("character");
    expect(pipeline).toEqual(CHARACTER_PIPELINE);
    expect(pipeline.some(s => s.stage === "rig")).toBe(true);
    expect(pipeline.some(s => s.stage === "animate")).toBe(true);
  });

  it("returns product pipeline without rig", () => {
    const pipeline = getPipeline("product");
    expect(pipeline.some(s => s.stage === "rig")).toBe(false);
    expect(pipeline.some(s => s.stage === "texture")).toBe(true);
  });
});

describe("validatePipeline", () => {
  it("passes valid pipeline", () => {
    const result = validatePipeline(WEB_PIPELINE);
    expect(result.valid).toBe(true);
    expect(result.missing).toHaveLength(0);
  });

  it("flags missing required stages", () => {
    const incomplete = [{ stage: "model" as const, tool: "blender" as const }];
    const result = validatePipeline(incomplete);
    expect(result.valid).toBe(false);
    expect(result.missing).toContain("export");
    expect(result.missing).toContain("verify");
  });

  it("flags wrong stage order", () => {
    const wrongOrder = [
      { stage: "export" as const, tool: "blender" as const },
      { stage: "model" as const, tool: "blender" as const },
      { stage: "verify" as const, tool: "custom" as const },
    ];
    const result = validatePipeline(wrongOrder);
    expect(result.issues.some(i => i.includes("after modeling"))).toBe(true);
  });
});

describe("generatePipelineScript", () => {
  it("generates bash script", () => {
    const script = generatePipelineScript(WEB_PIPELINE);
    expect(script).toContain("#!/bin/bash");
    expect(script).toContain("blender -b -P");
    expect(script).toContain("Stage: model");
    expect(script).toContain("Stage: export");
  });

  it("includes all stages", () => {
    const script = generatePipelineScript(WEB_PIPELINE);
    for (const step of WEB_PIPELINE) {
      expect(script).toContain(`Stage: ${step.stage}`);
    }
  });
});
