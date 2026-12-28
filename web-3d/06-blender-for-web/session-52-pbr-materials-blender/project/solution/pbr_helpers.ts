import { readFileSync } from "fs";
import { join } from "path";

const SCRIPT_PATH = join(__dirname, "pbr_materials.py");

export interface PBRCheck {
  hasPrincipled: boolean;
  hasMaterials: boolean;
  hasTextures: boolean;
  hasExport: boolean;
  issues: string[];
}

export function validatePBRScript(scriptPath = SCRIPT_PATH): PBRCheck {
  const content = readFileSync(scriptPath, "utf-8");
  const issues: string[] = [];

  const hasPrincipled = content.includes("Principled") || content.includes("BSDF");
  const hasMaterials = content.includes("create_material");
  const hasTextures = content.includes("TexImage") || content.includes("texture");
  const hasExport = content.includes("export_scene.gltf");

  if (!hasPrincipled) issues.push("Missing Principled BSDF");
  if (!hasMaterials) issues.push("No material creation");
  if (!hasTextures) issues.push("No texture support");
  if (!hasExport) issues.push("Missing export");

  return { hasPrincipled, hasMaterials, hasTextures, hasExport, issues };
}

/** PBR material presets for common surfaces. */
export const PBR_PRESETS = {
  "metal": { metallic: 1.0, roughness: 0.3, color: [0.7, 0.7, 0.7] },
  "plastic": { metallic: 0.0, roughness: 0.6, color: [0.8, 0.2, 0.2] },
  "glass": { metallic: 0.0, roughness: 0.1, ior: 1.5, color: [0.9, 0.9, 0.9] },
  "fabric": { metallic: 0.0, roughness: 0.9, color: [0.3, 0.3, 0.5] },
  "gold": { metallic: 1.0, roughness: 0.25, color: [0.83, 0.68, 0.21] },
  "rubber": { metallic: 0.0, roughness: 0.8, color: [0.1, 0.1, 0.1] },
  "wood": { metallic: 0.0, roughness: 0.7, color: [0.4, 0.25, 0.1] },
  "ceramic": { metallic: 0.0, roughness: 0.2, color: [0.9, 0.9, 0.9] },
} as const;

/** glTF material mapping — Blender → glTF. */
export const BLENDER_TO_GLTF = {
  "Base Color": "baseColorFactor",
  "Metallic": "metallicFactor",
  "Roughness": "roughnessFactor",
  "IOR": "ior (KHR_materials_ior)",
  "Normal": "normalTexture",
  "Emission": "emissiveFactor",
  "Alpha": "alphaMode",
} as const;

/** Check material for web compatibility. */
export function checkWebCompatibility(material: {
  hasPrincipled: boolean;
  hasEmission: boolean;
  hasTransmission: boolean;
  hasAlphaMode: string;
}): { compatible: boolean; warnings: string[] } {
  const warnings: string[] = [];

  if (!material.hasPrincipled) {
    warnings.push("No Principled BSDF — may not export correctly");
  }
  if (material.hasTransmission) {
    warnings.push("Transmission requires KHR_materials_transmission extension");
  }
  if (material.hasAlphaMode === "BLEND" && material.hasEmission) {
    warnings.push("Transparent + emission may have sorting issues");
  }

  return {
    compatible: warnings.length === 0,
    warnings,
  };
}
