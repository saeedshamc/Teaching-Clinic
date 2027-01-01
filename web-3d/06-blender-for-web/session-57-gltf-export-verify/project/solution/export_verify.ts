/** glTF export settings and verification for Blender → Three.js. */

/** Blender glTF export settings for web. */
export const EXPORT_SETTINGS = {
  format: "GLB",
  export_apply: true,
  export_yup: true,
  export_texcoords: true,
  export_normals: true,
  export_materials: "EXPORT",
  export_cameras: false,
  export_lights: false,
  export_animations: true,
  export_animation_mode: "ACTIONS",
  export_force_sampling: true,
  export_image_format: "AUTO",
  export_extras: true,
} as const;

/** Check if export settings are web-optimized. */
export function checkExportSettings(settings: Record<string, unknown>): {
  webReady: boolean;
  issues: string[];
  recommendations: string[];
} {
  const issues: string[] = [];
  const recommendations: string[] = [];

  if (settings.export_cameras === true) {
    issues.push("Cameras exported — unnecessary for web");
    recommendations.push("Set export_cameras=False");
  }
  if (settings.export_lights === true) {
    issues.push("Lights exported — handle in Three.js");
    recommendations.push("Set export_lights=False");
  }
  if (settings.export_apply !== true) {
    issues.push("Modifiers not applied — may cause issues");
    recommendations.push("Set export_apply=True");
  }
  if (settings.export_yup !== true) {
    issues.push("Not Y-up — glTF standard is Y-up");
    recommendations.push("Set export_yup=True");
  }
  if (settings.export_texcoords !== true) {
    issues.push("UVs not exported — textures won't work");
    recommendations.push("Set export_texcoords=True");
  }

  return {
    webReady: issues.length === 0,
    issues,
    recommendations,
  };
}

/** Three.js loading checklist. */
export const THREEJS_CHECKLIST = [
  { item: "Model loads without errors", critical: true },
  { item: "Scale is correct (1 unit = 1 meter)", critical: true },
  { item: "Orientation is correct (Y-up)", critical: true },
  { item: "Materials look correct", critical: true },
  { item: "Textures are applied", critical: true },
  { item: "Animations play", critical: false },
  { item: "No missing textures", critical: true },
  { item: "Bounding box is reasonable", critical: true },
] as const;

/** Verify model in Three.js. */
export function verifyThreeJSModel(model: {
  meshes: number;
  materials: number;
  textures: number;
  animations: number;
  boundingBox: { min: number[]; max: number[] };
}): { valid: boolean; issues: string[] } {
  const issues: string[] = [];

  if (model.meshes === 0) issues.push("No meshes found");
  if (model.materials === 0) issues.push("No materials found");
  if (model.textures === 0) issues.push("No textures — may be untextured");
  if (model.animations === 0) issues.push("No animations — may be static");

  // Check bounding box
  const size = model.boundingBox.max.map((v, i) => v - model.boundingBox.min[i]);
  const maxDim = Math.max(...size);
  if (maxDim > 1000) issues.push(`Model too large: ${maxDim.toFixed(0)} units`);
  if (maxDim < 0.01) issues.push(`Model too small: ${maxDim.toFixed(4)} units`);

  return { valid: issues.length === 0, issues };
}

/** Common export problems and solutions. */
export const EXPORT_PROBLEMS = {
  "black_materials": {
    cause: "Color space wrong or missing textures",
    solution: "Check texture paths, use sRGB for color textures",
  },
  "upside_down": {
    cause: "Y-up not enabled",
    solution: "Set export_yup=True in Blender",
  },
  "missing_textures": {
    cause: "Textures not packed or wrong paths",
    solution: "Pack images before export, check file paths",
  },
  "broken_animations": {
    cause: "Actions not exported or wrong mode",
    solution: "Set export_animation_mode='ACTIONS', export_force_sampling=True",
  },
  "huge_file": {
    cause: "Unoptimized textures or geometry",
    solution: "Compress textures, decimate geometry, use Draco/Meshopt",
  },
  "wrong_scale": {
    cause: "Blender units ≠ meters",
    solution: "Set scene units to meters, apply scale",
  },
} as const;
