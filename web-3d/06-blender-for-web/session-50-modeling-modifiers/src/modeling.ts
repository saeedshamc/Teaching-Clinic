import { readFileSync } from "fs";
import { join } from "path";

const SCRIPT_PATH = join(__dirname, "modeling.py");

export interface ModelingCheck {
  hasFunctions: boolean;
  hasModifiers: boolean;
  hasExport: boolean;
  hasVerification: boolean;
  issues: string[];
}

export function validateModelingScript(scriptPath = SCRIPT_PATH): ModelingCheck {
  const content = readFileSync(scriptPath, "utf-8");
  const issues: string[] = [];

  const hasFunctions = content.includes("def create_") || content.includes("def main");
  const hasModifiers = content.includes("modifiers.new") || content.includes("BEVEL") || content.includes("ARRAY");
  const hasExport = content.includes("export_scene.gltf");
  const hasVerification = content.includes("verify") || content.includes("print");

  if (!hasFunctions) issues.push("Missing create functions");
  if (!hasModifiers) issues.push("No modifiers used");
  if (!hasExport) issues.push("Missing glTF export");
  if (!hasVerification) issues.push("Missing verification");

  // Check for common modeling issues
  if (content.includes("TODO")) issues.push("Contains TODO");
  if (!content.includes("apply")) issues.push("Modifiers not applied before export");

  return { hasFunctions, hasModifiers, hasExport, hasVerification, issues };
}

/** Common Blender modifiers for web. */
export const WEB_MODIFIERS = {
  "BEVEL": {
    purpose: "Rounded edges — softer look",
    webUse: "Product models, furniture",
    settings: { width: 0.02, segments: 3 },
  },
  "ARRAY": {
    purpose: "Repeat geometry — instancing",
    webUse: "Fences, stairs, crowds",
    settings: { count: 4, offset: [1, 0, 0] },
  },
  "MIRROR": {
    purpose: "Symmetric modeling",
    webUse: "Characters, vehicles",
    settings: { axis: "X", clip: true },
  },
  "SUBSURF": {
    purpose: "Smooth subdivision",
    webUse: "Organic shapes — apply before export",
    settings: { levels: 2, render_levels: 2 },
  },
  "SOLIDIFY": {
    purpose: "Give thickness to surfaces",
    webUse: "Paper, cloth, thin objects",
    settings: { thickness: 0.01 },
  },
  "DECIMATE": {
    purpose: "Reduce polygon count",
    webUse: "LOD generation, optimization",
    settings: { ratio: 0.5 },
  },
} as const;

/** Polygon budget guidelines. */
export const POLYGON_BUDGETS = {
  "hero": { maxTriangles: 100000, maxVertices: 50000 },
  "character": { maxTriangles: 50000, maxVertices: 25000 },
  "prop": { maxTriangles: 10000, maxVertices: 5000 },
  "environment": { maxTriangles: 200000, maxVertices: 100000 },
  "ui": { maxTriangles: 1000, maxVertices: 500 },
} as const;

/** Check if mesh exceeds budget. */
export function checkPolygonBudget(
  category: keyof typeof POLYGON_BUDGETS,
  triangles: number,
  vertices: number
): { withinBudget: boolean; issues: string[] } {
  const budget = POLYGON_BUDGETS[category];
  const issues: string[] = [];

  if (triangles > budget.maxTriangles) {
    issues.push(`Triangles: ${triangles} > ${budget.maxTriangles}`);
  }
  if (vertices > budget.maxVertices) {
    issues.push(`Vertices: ${vertices} > ${budget.maxVertices}`);
  }

  return { withinBudget: issues.length === 0, issues };
}
