import { readFileSync } from "fs";
import { join } from "path";

const SCRIPT_PATH = join(__dirname, "uv_unwrap.py");

export interface UVCheck {
  hasUnwrap: boolean;
  hasSeams: boolean;
  hasPack: boolean;
  hasExport: boolean;
  issues: string[];
}

export function validateUVScript(scriptPath = SCRIPT_PATH): UVCheck {
  const content = readFileSync(scriptPath, "utf-8");
  const issues: string[] = [];

  const hasUnwrap = content.includes("smart_project") || content.includes("unwrap");
  const hasSeams = content.includes("mark_seam");
  const hasPack = content.includes("pack_islands");
  const hasExport = content.includes("export_scene.gltf");

  if (!hasUnwrap) issues.push("Missing UV unwrap");
  if (!hasSeams) issues.push("No seam marking");
  if (!hasPack) issues.push("No island packing");
  if (!hasExport) issues.push("Missing export");

  return { hasUnwrap, hasSeams, hasPack, hasExport, issues };
}

/** UV unwrap methods for different geometry types. */
export const UV_METHODS = {
  "smart_project": {
    name: "Smart UV Project",
    bestFor: "General purpose, complex shapes",
    settings: { angle_limit: 66, island_margin: 0.02 },
    pros: "Automatic, handles most cases",
    cons: "May create many small islands",
  },
  "cube_project": {
    name: "Cube Projection",
    bestFor: "Hard surfaces, boxes",
    settings: { cube_size: 1.0 },
    pros: "Clean projection for boxy shapes",
    cons: "Distortion on non-cubic shapes",
  },
  "cylinder_project": {
    name: "Cylinder Projection",
    bestFor: "Cylindrical objects",
    settings: { direction: "ALIGN_TO_OBJECT", correct_aspect: true },
    pros: "Good for bottles, pipes, columns",
    cons: "Distortion at poles",
  },
  "sphere_project": {
    name: "Sphere Projection",
    bestFor: "Spherical objects",
    settings: {},
    pros: "Even distribution on spheres",
    cons: "Seam at poles",
  },
  "manual": {
    name: "Manual Unwrap",
    bestFor: "Hero assets, characters",
    settings: { margin: 0.02 },
    pros: "Best quality, full control",
    cons: "Time-consuming",
  },
} as const;

/** UV quality checks. */
export function checkUVQuality(uvData: {
  coverage: number;
  islandCount: number;
  overlapCount: number;
  minIslandSize: number;
}): { score: number; issues: string[] } {
  const issues: string[] = [];
  let score = 100;

  if (uvData.coverage < 0.5) {
    issues.push("Low UV coverage — wasted texture space");
    score -= 20;
  }
  if (uvData.overlapCount > 0) {
    issues.push(`${uvData.overlapCount} overlapping UVs`);
    score -= 30;
  }
  if (uvData.minIslandSize < 0.01) {
    issues.push("Very small UV islands — texture waste");
    score -= 15;
  }
  if (uvData.islandCount > 50) {
    issues.push("Too many UV islands — consider merging");
    score -= 10;
  }

  return { score: Math.max(0, score), issues };
}

/** UV margin recommendations. */
export const UV_MARGINS = {
  "low": 0.005,   // 0.5% — tight packing
  "medium": 0.02, // 2% — standard
  "high": 0.05,   // 5% — prevent bleeding on mipmaps
} as const;

/** Texture resolution per UV area. */
export function textureResolutionForUV(uvArea: number, targetTexelDensity = 10): number {
  // texel density = pixels per UV unit
  // uvArea in UV space (0-1)
  return Math.ceil(Math.sqrt(uvArea) * targetTexelDensity * 1024);
}
