/** Complete Blender → Web pipeline orchestration. */

/** Pipeline stages. */
export type PipelineStage =
  | "model"
  | "uv"
  | "material"
  | "texture"
  | "bake"
  | "rig"
  | "animate"
  | "export"
  | "optimize"
  | "verify";

/** Pipeline step definition. */
export interface PipelineStep {
  stage: PipelineStage;
  tool: "blender" | "gltf-transform" | "custom";
  script?: string;
  params?: Record<string, unknown>;
  verify?: (result: unknown) => boolean;
}

/** Standard web asset pipeline. */
export const WEB_PIPELINE: PipelineStep[] = [
  { stage: "model", tool: "blender", script: "model.py" },
  { stage: "uv", tool: "blender", script: "uv.py" },
  { stage: "material", tool: "blender", script: "materials.py" },
  { stage: "bake", tool: "blender", script: "bake.py" },
  { stage: "export", tool: "blender", script: "export.py" },
  { stage: "optimize", tool: "gltf-transform", script: "optimize.mjs" },
  { stage: "verify", tool: "custom", script: "verify.mjs" },
];

/** Pipeline for animated character. */
export const CHARACTER_PIPELINE: PipelineStep[] = [
  { stage: "model", tool: "blender", script: "character_model.py" },
  { stage: "uv", tool: "blender", script: "uv.py" },
  { stage: "material", tool: "blender", script: "materials.py" },
  { stage: "texture", tool: "blender", script: "textures.py" },
  { stage: "rig", tool: "blender", script: "rig.py" },
  { stage: "animate", tool: "blender", script: "animate.py" },
  { stage: "export", tool: "blender", script: "export.py" },
  { stage: "optimize", tool: "gltf-transform", script: "optimize.mjs" },
  { stage: "verify", tool: "custom", script: "verify.mjs" },
];

/** Pipeline for environment scene. */
export const ENVIRONMENT_PIPELINE: PipelineStep[] = [
  { stage: "model", tool: "blender", script: "environment.py" },
  { stage: "uv", tool: "blender", script: "uv.py" },
  { stage: "material", tool: "blender", script: "materials.py" },
  { stage: "texture", tool: "blender", script: "textures.py" },
  { stage: "bake", tool: "blender", script: "bake.py" },
  { stage: "export", tool: "blender", script: "export.py" },
  { stage: "optimize", tool: "gltf-transform", script: "optimize.mjs" },
  { stage: "verify", tool: "custom", script: "verify.mjs" },
];

/** Pipeline for product viewer. */
export const PRODUCT_PIPELINE: PipelineStep[] = [
  { stage: "model", tool: "blender", script: "product.py" },
  { stage: "uv", tool: "blender", script: "uv.py" },
  { stage: "material", tool: "blender", script: "materials.py" },
  { stage: "texture", tool: "blender", script: "textures.py" },
  { stage: "export", tool: "blender", script: "export.py" },
  { stage: "optimize", tool: "gltf-transform", script: "optimize.mjs" },
  { stage: "verify", tool: "custom", script: "verify.mjs" },
];

/** Get pipeline by type. */
export function getPipeline(type: "web" | "character" | "environment" | "product"): PipelineStep[] {
  switch (type) {
    case "character": return CHARACTER_PIPELINE;
    case "environment": return ENVIRONMENT_PIPELINE;
    case "product": return PRODUCT_PIPELINE;
    default: return WEB_PIPELINE;
  }
}

/** Validate pipeline completeness. */
export function validatePipeline(steps: PipelineStep[]): {
  valid: boolean;
  missing: PipelineStage[];
  issues: string[];
} {
  const required: PipelineStage[] = ["model", "export", "verify"];
  const missing = required.filter(s => !steps.some(step => step.stage === s));
  const issues: string[] = [];

  if (missing.length > 0) {
    issues.push(`Missing required stages: ${missing.join(", ")}`);
  }

  // Check for UV before material (UVs needed for texturing)
  const uvIndex = steps.findIndex(s => s.stage === "uv");
  const matIndex = steps.findIndex(s => s.stage === "material");
  if (uvIndex > -1 && matIndex > -1 && uvIndex > matIndex) {
    issues.push("UV unwrapping should come before material setup");
  }

  // Check export comes after model
  const modelIndex = steps.findIndex(s => s.stage === "model");
  const exportIndex = steps.findIndex(s => s.stage === "export");
  if (modelIndex > -1 && exportIndex > -1 && modelIndex > exportIndex) {
    issues.push("Export should come after modeling");
  }

  return {
    valid: issues.length === 0,
    missing,
    issues,
  };
}

/** Generate pipeline script. */
export function generatePipelineScript(steps: PipelineStep[]): string {
  const lines: string[] = ["#!/bin/bash", "set -e", ""];

  for (const step of steps) {
    lines.push(`# Stage: ${step.stage}`);
    switch (step.tool) {
      case "blender":
        lines.push(`blender -b -P scripts/${step.script}`);
        break;
      case "gltf-transform":
        lines.push(`npx gltf-transform ${step.script?.replace(".mjs", "")}`);
        break;
      case "custom":
        lines.push(`node scripts/${step.script}`);
        break;
    }
    lines.push("");
  }

  return lines.join("\n");
}
