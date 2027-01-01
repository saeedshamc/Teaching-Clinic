import { readFileSync } from "fs";
import { join } from "path";

const SCRIPT_PATH = join(__dirname, "topology.py");

export interface TopologyCheck {
  hasAnalysis: boolean;
  hasDecimate: boolean;
  hasBudget: boolean;
  hasExport: boolean;
  issues: string[];
}

export function validateTopologyScript(scriptPath = SCRIPT_PATH): TopologyCheck {
  const content = readFileSync(scriptPath, "utf-8");
  const issues: string[] = [];

  const hasAnalysis = content.includes("analyze_mesh") || content.includes("bmesh");
  const hasDecimate = content.includes("decimate") || content.includes("DECIMATE");
  const hasBudget = content.includes("budget") || content.includes("check_web");
  const hasExport = content.includes("export_scene.gltf");

  if (!hasAnalysis) issues.push("No mesh analysis");
  if (!hasDecimate) issues.push("No decimation");
  if (!hasBudget) issues.push("No budget checking");
  if (!hasExport) issues.push("Missing export");

  return { hasAnalysis, hasDecimate, hasBudget, hasExport, issues };
}

/** Polygon budget guidelines for web. */
export const WEB_BUDGETS = {
  "hero": { maxTriangles: 100000, maxVertices: 50000, lodLevels: 3 },
  "character": { maxTriangles: 50000, maxVertices: 25000, lodLevels: 3 },
  "prop": { maxTriangles: 10000, maxVertices: 5000, lodLevels: 2 },
  "environment": { maxTriangles: 200000, maxVertices: 100000, lodLevels: 2 },
  "ui": { maxTriangles: 1000, maxVertices: 500, lodLevels: 1 },
  "particle": { maxTriangles: 100, maxVertices: 50, lodLevels: 1 },
} as const;

/** Check mesh against budget. */
export function checkBudget(
  category: keyof typeof WEB_BUDGETS,
  triangles: number,
  vertices: number
): { withinBudget: boolean; issues: string[]; reductionNeeded?: number } {
  const budget = WEB_BUDGETS[category];
  const issues: string[] = [];
  let reductionNeeded: number | undefined;

  if (triangles > budget.maxTriangles) {
    issues.push(`Triangles: ${triangles} > ${budget.maxTriangles}`);
    reductionNeeded = budget.maxTriangles / triangles;
  }
  if (vertices > budget.maxVertices) {
    issues.push(`Vertices: ${vertices} > ${budget.maxVertices}`);
  }

  return {
    withinBudget: issues.length === 0,
    issues,
    reductionNeeded,
  };
}

/** Decimation ratio calculation. */
export function calculateDecimateRatio(
  currentTris: number,
  targetTris: number
): number {
  return Math.min(1.0, targetTris / currentTris);
}

/** LOD generation strategy. */
export function lodStrategy(category: keyof typeof WEB_BUDGETS): {
  levels: number;
  ratios: number[];
  distances: number[];
} {
  const budget = WEB_BUDGETS[category];
  const levels = budget.lodLevels;

  // Generate decimation ratios for each LOD level
  const ratios: number[] = [];
  const distances: number[] = [];

  for (let i = 0; i < levels; i++) {
    ratios.push(1.0 - (i * 0.5)); // 1.0, 0.5, 0.0
    distances.push(i * 50); // 0, 50, 100
  }

  return { levels, ratios, distances };
}
