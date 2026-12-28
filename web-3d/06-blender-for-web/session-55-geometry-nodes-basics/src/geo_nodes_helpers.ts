import { readFileSync } from "fs";
import { join } from "path";

const SCRIPT_PATH = join(__dirname, "geometry_nodes.py");

export interface GeoNodesCheck {
  hasNodeGroups: boolean;
  hasDistribute: boolean;
  hasInstance: boolean;
  hasExport: boolean;
  issues: string[];
}

export function validateGeoNodesScript(scriptPath = SCRIPT_PATH): GeoNodesCheck {
  const content = readFileSync(scriptPath, "utf-8");
  const issues: string[] = [];

  const hasNodeGroups = content.includes("node_groups.new") || content.includes("GeometryNodeTree");
  const hasDistribute = content.includes("DistributePoints") || content.includes("distribute");
  const hasInstance = content.includes("InstanceOnPoints") || content.includes("instance");
  const hasExport = content.includes("export_scene.gltf");

  if (!hasNodeGroups) issues.push("No node groups created");
  if (!hasDistribute) issues.push("No point distribution");
  if (!hasInstance) issues.push("No instancing");
  if (!hasExport) issues.push("Missing export");

  return { hasNodeGroups, hasDistribute, hasInstance, hasExport, issues };
}

/** Common geometry nodes for web. */
export const GEO_NODES = {
  "DistributePointsOnFaces": {
    name: "Distribute Points on Faces",
    purpose: "Scatter points on surface",
    useFor: "Forests, crowds, debris",
    inputs: ["Mesh", "Density", "Seed"],
    outputs: ["Points", "Normal", "Rotation"],
  },
  "InstanceOnPoints": {
    name: "Instance on Points",
    purpose: "Place objects at points",
    useFor: "Trees, rocks, props",
    inputs: ["Points", "Instance", "Pick Instance"],
    outputs: ["Instances"],
  },
  "RealizeInstances": {
    name: "Realize Instances",
    purpose: "Convert instances to real geometry",
    useFor: "Export, boolean operations",
    inputs: ["Geometry", "Selection"],
    outputs: ["Geometry"],
  },
  "Transform": {
    name: "Transform",
    purpose: "Move, rotate, scale geometry",
    useFor: "Positioning, animation",
    inputs: ["Geometry", "Translation", "Rotation", "Scale"],
    outputs: ["Geometry"],
  },
  "CurveToPoints": {
    name: "Curve to Points",
    purpose: "Convert curve to points",
    useFor: "Fences, roads, paths",
    inputs: ["Curve", "Count", "Length"],
    outputs: ["Points", "Tangent", "Normal"],
  },
  "MeshLine": {
    name: "Mesh Line",
    purpose: "Create line of vertices",
    useFor: "Ropes, wires, paths",
    inputs: ["Count", "Start Location", "Offset"],
    outputs: ["Mesh"],
  },
  "SetPosition": {
    name: "Set Position",
    purpose: "Move vertices procedurally",
    useFor: "Terrain, waves, deformation",
    inputs: ["Geometry", "Offset", "Selection"],
    outputs: ["Geometry"],
  },
} as const;

/** Procedural generation patterns. */
export const PROC_PATTERNS = {
  "scatter": {
    name: "Scatter",
    nodes: ["DistributePointsOnFaces", "InstanceOnPoints", "RealizeInstances"],
    example: "Forest, rocks, debris",
  },
  "fence": {
    name: "Fence/Path",
    nodes: ["CurveToPoints", "InstanceOnPoints"],
    example: "Fence posts, street lights",
  },
  "terrain": {
    name: "Terrain",
    nodes: ["MeshLine", "SetPosition", "NoiseTexture"],
    example: "Hills, waves, displacement",
  },
  "wall": {
    name: "Wall/Building",
    nodes: ["MeshLine", "InstanceOnPoints", "Transform"],
    example: "Brick walls, city blocks",
  },
} as const;
