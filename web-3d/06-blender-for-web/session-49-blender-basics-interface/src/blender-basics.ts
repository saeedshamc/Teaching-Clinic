/** Blender script validation — checks Python script structure without Blender. */

import { readFileSync } from "fs";
import { join } from "path";

const SCRIPT_PATH = join(__dirname, "blender_basics.py");

export interface BlenderScriptCheck {
  hasMain: boolean;
  hasExport: boolean;
  hasClear: boolean;
  hasVerify: boolean;
  usesBpy: boolean;
  issues: string[];
}

/** Validate Blender Python script structure. */
export function validateBlenderScript(scriptPath = SCRIPT_PATH): BlenderScriptCheck {
  const content = readFileSync(scriptPath, "utf-8");
  const issues: string[] = [];

  const hasMain = content.includes("def main():");
  const hasExport = content.includes("export_scene.gltf") || content.includes("export_scene.fbx");
  const hasClear = content.includes("select_all") && content.includes("object.delete");
  const hasVerify = content.includes("verify_scene") || content.includes("print");
  const usesBpy = content.includes("import bpy");

  if (!usesBpy) issues.push("Missing 'import bpy'");
  if (!hasMain) issues.push("Missing main() function");
  if (!hasExport) issues.push("Missing export function");
  if (!hasClear) issues.push("Missing scene clear");
  if (!hasVerify) issues.push("Missing verification output");

  // Check for common issues
  if (content.includes("TODO")) issues.push("Contains TODO comments");
  if (content.includes("FIXME")) issues.push("Contains FIXME comments");

  return { hasMain, hasExport, hasClear, hasVerify, usesBpy, issues };
}

/** Blender interface concepts for web developers. */
export const BLENDER_CONCEPTS = {
  "3D Viewport": {
    description: "Main workspace — navigate with middle mouse",
    shortcuts: ["G=grab", "R=rotate", "S=scale", "E=extrude", "Tab=edit mode"],
    webRelevance: "Modeling and scene setup",
  },
  "Outliner": {
    description: "Scene hierarchy — all objects listed",
    webRelevance: "Scene graph — similar to Three.js scene",
  },
  "Properties Panel": {
    description: "Object/material/render settings",
    webRelevance: "Material properties → glTF export",
  },
  "Timeline": {
    description: "Animation frames and keyframes",
    webRelevance: "Animation export to glTF",
  },
  "UV Editor": {
    description: "Texture coordinate editing",
    webRelevance: "Texture mapping for web",
  },
  "Shader Editor": {
    description: "Node-based material creation",
    webRelevance: "Principled BSDF → PBR materials",
  },
} as const;

/** Keyboard shortcuts for Blender → web workflow. */
export const KEYBOARD_SHORTCUTS = {
  "navigation": {
    "Middle Mouse": "Orbit view",
    "Shift + Middle Mouse": "Pan view",
    "Scroll Wheel": "Zoom",
    "Numpad 1/3/7": "Front/Side/Top view",
    "Numpad 5": "Toggle perspective/ortho",
  },
  "modeling": {
    "Tab": "Edit mode",
    "G": "Grab/move",
    "R": "Rotate",
    "S": "Scale",
    "E": "Extrude",
    "Ctrl+R": "Loop cut",
    "K": "Knife tool",
  },
  "materials": {
    "Shift+F3": "Search menu",
    "Ctrl+Shift+B": "Add material",
  },
  "export": {
    "File > Export > glTF 2.0": "Export for web",
  },
} as const;

/** Web export checklist. */
export const EXPORT_CHECKLIST = [
  { item: "Apply all modifiers", critical: true },
  { item: "Real-world scale (1 unit = 1 meter)", critical: true },
  { item: "Y-up orientation", critical: true },
  { item: "PBR materials only", critical: true },
  { item: "No cameras/lights in export", critical: false },
  { item: "UV unwrapped for texturing", critical: false },
  { item: "Animations on separate actions", critical: false },
  { item: "Test in Three.js after export", critical: true },
] as const;
