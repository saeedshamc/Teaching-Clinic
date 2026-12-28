import { readFileSync } from "fs";
import { join } from "path";

const SCRIPT_PATH = join(__dirname, "lighting.py");

export interface LightingCheck {
  hasLights: boolean;
  hasWorld: boolean;
  hasBake: boolean;
  hasExport: boolean;
  issues: string[];
}

export function validateLightingScript(scriptPath = SCRIPT_PATH): LightingCheck {
  const content = readFileSync(scriptPath, "utf-8");
  const issues: string[] = [];

  const hasLights = content.includes("create_.*_light") || content.includes("LIGHT");
  const hasWorld = content.includes("world") || content.includes("World");
  const hasBake = content.includes("bake") || content.includes("BAKE");
  const hasExport = content.includes("export_scene.gltf");

  if (!hasLights) issues.push("No lights created");
  if (!hasWorld) issues.push("No world/environment setup");
  if (!hasBake) issues.push("No baking functions");
  if (!hasExport) issues.push("Missing export");

  return { hasLights, hasWorld, hasBake, hasExport, issues };
}

/** Three-point lighting setup. */
export const THREE_POINT_LIGHTING = {
  "key": {
    purpose: "Main light — establishes form",
    intensity: "100%",
    position: "45° above, 45° to side",
    color: "Neutral white",
  },
  "fill": {
    purpose: "Fill shadows — softer",
    intensity: "50% of key",
    position: "Opposite side, lower",
    color: "Slightly cooler",
  },
  "rim": {
    purpose: "Edge definition — separates subject",
    intensity: "75% of key",
    position: "Behind subject",
    color: "Slightly warmer",
  },
} as const;

/** Baking types for web. */
export const BAKE_TYPES = {
  "ambient_occlusion": {
    name: "Ambient Occlusion",
    what: "Contact shadows, crevice darkening",
    useFor: "Adding depth cheaply",
    resolution: "1024-2048",
    colorSpace: "Non-Color",
  },
  "diffuse": {
    name: "Diffuse",
    what: "Base color + baked lighting",
    useFor: "Static scenes, archviz",
    resolution: "2048-4096",
    colorSpace: "sRGB",
  },
  "normal": {
    name: "Normal Map",
    what: "High-poly detail on low-poly",
    useFor: "Detailed surfaces",
    resolution: "2048-4096",
    colorSpace: "Non-Color",
  },
  "combined": {
    name: "Combined",
    what: "AO + diffuse + specular",
    useFor: "Legacy workflows",
    resolution: "2048-4096",
    colorSpace: "sRGB",
  },
} as const;

/** Lightmap UV requirements. */
export function lightmapRequirements(): {
  margin: number;
  resolution: string;
  noOverlaps: boolean;
} {
  return {
    margin: 0.05, // 5% — larger than texture UVs
    resolution: "2048 minimum",
    noOverlaps: true,
  };
}
