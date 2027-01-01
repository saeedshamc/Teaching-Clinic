/** Environment scene asset preparation. */

/** Environment scene types. */
export type SceneType =
  | "indoor"
  | "outdoor"
  | "studio"
  | "nature"
  | "urban"
  | "abstract";

/** Scene requirements. */
export interface SceneSpec {
  maxPolygons: number;
  maxDrawCalls: number;
  maxFileSizeMB: number;
  requiresLighting: boolean;
  requiresHDRI: boolean;
  mobileOptimized: boolean;
}

/** Default scene spec. */
export const DEFAULT_SCENE_SPEC: SceneSpec = {
  maxPolygons: 200000,
  maxDrawCalls: 100,
  maxFileSizeMB: 10,
  requiresLighting: true,
  requiresHDRI: false,
  mobileOptimized: true,
};

/** Scene type presets. */
export const SCENE_PRESETS: Record<SceneType, Partial<SceneSpec>> = {
  indoor: { maxPolygons: 100000, maxDrawCalls: 80, requiresLighting: true },
  outdoor: { maxPolygons: 200000, maxDrawCalls: 120, requiresHDRI: true },
  studio: { maxPolygons: 50000, maxDrawCalls: 50, requiresHDRI: true },
  nature: { maxPolygons: 300000, maxDrawCalls: 150, mobileOptimized: false },
  urban: { maxPolygons: 250000, maxDrawCalls: 100, requiresLighting: true },
  abstract: { maxPolygons: 50000, maxDrawCalls: 30, requiresHDRI: false },
};

/** Check scene against spec. */
export function checkSceneSpec(scene: {
  polygons: number;
  drawCalls: number;
  fileSizeMB: number;
  hasLighting: boolean;
  hasHDRI: boolean;
}, type: SceneType, spec: SceneSpec = DEFAULT_SCENE_SPEC): {
  passes: boolean;
  issues: string[];
} {
  const issues: string[] = [];
  const preset = SCENE_PRESETS[type];
  const mergedSpec = { ...spec, ...preset };

  if (scene.polygons > mergedSpec.maxPolygons) {
    issues.push(`Too many polygons: ${scene.polygons} > ${mergedSpec.maxPolygons}`);
  }
  if (scene.drawCalls > mergedSpec.maxDrawCalls) {
    issues.push(`Too many draw calls: ${scene.drawCalls} > ${mergedSpec.maxDrawCalls}`);
  }
  if (scene.fileSizeMB > mergedSpec.maxFileSizeMB) {
    issues.push(`File too large: ${scene.fileSizeMB}MB > ${mergedSpec.maxFileSizeMB}MB`);
  }
  if (mergedSpec.requiresLighting && !scene.hasLighting) {
    issues.push("Missing lighting setup");
  }
  if (mergedSpec.requiresHDRI && !scene.hasHDRI) {
    issues.push("Missing HDRI environment map");
  }

  return { passes: issues.length === 0, issues };
}

/** Environment map types. */
export const ENVIRONMENT_MAPS = {
  hdri: "High dynamic range image (.hdr)",
  exr: "OpenEXR format",
  cubeMap: "Cube map (6 faces)",
  equirectangular: "Equirectangular projection",
};

/** Lighting setups for different scenes. */
export const SCENE_LIGHTING = {
  indoor: {
    ambient: { intensity: 0.3 },
    key: { type: "PointLight", intensity: 1, position: [0, 3, 0] },
    fill: { type: "PointLight", intensity: 0.5, position: [-3, 2, 3] },
  },
  outdoor: {
    sun: { type: "DirectionalLight", intensity: 2, position: [5, 10, 5] },
    sky: { type: "HemisphereLight", skyColor: 0x87ceeb, groundColor: 0x8b4513 },
  },
  studio: {
    key: { type: "SpotLight", intensity: 3, position: [0, 5, 5] },
    fill: { type: "SpotLight", intensity: 1, position: [-5, 3, 0] },
    rim: { type: "SpotLight", intensity: 2, position: [0, 3, -5] },
  },
  nature: {
    sun: { type: "DirectionalLight", intensity: 1.5, position: [10, 20, 5] },
    ambient: { intensity: 0.4 },
    fog: { color: 0x87ceeb, near: 50, far: 200 },
  },
};

/** Optimize scene for web. */
export function optimizeScene(scene: {
  polygons: number;
  drawCalls: number;
  fileSizeMB: number;
  type: SceneType;
}): {
  optimized: boolean;
  recommendations: string[];
} {
  const recommendations: string[] = [];

  if (scene.polygons > 100000) {
    recommendations.push("Use LOD for distant objects");
    recommendations.push("Decimate high-poly meshes");
  }
  if (scene.drawCalls > 50) {
    recommendations.push("Merge static geometry");
    recommendations.push("Use instancing for repeated objects");
  }
  if (scene.fileSizeMB > 5) {
    recommendations.push("Compress textures (KTX2)");
    recommendations.push("Use Draco for geometry");
  }
  if (scene.type === "nature" && scene.polygons > 200000) {
    recommendations.push("Reduce vegetation density for mobile");
  }

  return {
    optimized: recommendations.length === 0,
    recommendations,
  };
}
