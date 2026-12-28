import { readFileSync } from "fs";
import { join } from "path";

const SCRIPT_PATH = join(__dirname, "rigging.py");

export interface RiggingCheck {
  hasArmature: boolean;
  hasKeyframes: boolean;
  hasShapeKeys: boolean;
  hasExport: boolean;
  issues: string[];
}

export function validateRiggingScript(scriptPath = SCRIPT_PATH): RiggingCheck {
  const content = readFileSync(scriptPath, "utf-8");
  const issues: string[] = [];

  const hasArmature = content.includes("armature") || content.includes("ARMATURE");
  const hasKeyframes = content.includes("keyframe_insert") || content.includes("animation");
  const hasShapeKeys = content.includes("shape_key") || content.includes("ShapeKey");
  const hasExport = content.includes("export_scene.gltf");

  if (!hasArmature) issues.push("No armature/rig");
  if (!hasKeyframes) issues.push("No keyframe animation");
  if (!hasShapeKeys) issues.push("No shape keys");
  if (!hasExport) issues.push("Missing export");

  return { hasArmature, hasKeyframes, hasShapeKeys, hasExport, issues };
}

/** Bone naming conventions for web. */
export const BONE_NAMING = {
  "Root": "Master control bone",
  "Hips": "Pelvis — root of character",
  "Spine": "Lower spine",
  "Chest": "Upper spine/chest",
  "Neck": "Neck connection",
  "Head": "Head bone",
  "Arm.L": "Left upper arm",
  "Forearm.L": "Left forearm",
  "Hand.L": "Left hand",
  "Arm.R": "Right upper arm",
  "Forearm.R": "Right forearm",
  "Hand.R": "Right hand",
  "Thigh.L": "Left thigh",
  "Shin.L": "Left shin",
  "Foot.L": "Left foot",
  "Thigh.R": "Right thigh",
  "Shin.R": "Right shin",
  "Foot.R": "Right foot",
} as const;

/** Animation export modes. */
export const EXPORT_MODES = {
  "ACTIONS": {
    name: "Actions",
    description: "Each action as separate animation clip",
    bestFor: "Multiple animations on one model",
  },
  "ACTIVE_ACTIONS": {
    name: "Active Actions",
    description: "Only currently active actions",
    bestFor: "Single animation export",
  },
  "NLA_TRACKS": {
    name: "NLA Tracks",
    description: "Non-linear animation tracks",
    bestFor: "Complex animation layering",
  },
  "SCENE": {
    name: "Scene",
    description: "All animations in scene",
    bestFor: "Multiple objects with animations",
  },
} as const;

/** Shape key naming for facial animation. */
export const SHAPE_KEY_NAMES = {
  "blink": "Eye blink",
  "smile": "Smile expression",
  "frown": "Frown expression",
  "jaw_open": "Jaw drop",
  "mouth_open": "Mouth open",
  "eyebrow_raise": "Eyebrow raise",
  "squint": "Eye squint",
} as const;
