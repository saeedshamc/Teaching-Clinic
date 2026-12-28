/** gltf-transform and gltfpack optimization pipeline helpers. */

export interface OptimizationStep {
  name: string;
  command: string;
  description: string;
  expectedSavings: string;
}

/** gltf-transform CLI commands. */
export const GLTF_TRANSFORM_COMMANDS: OptimizationStep[] = [
  {
    name: "inspect",
    command: "gltf-transform inspect model.glb",
    description: "Analyze model — vertices, textures, animations",
    expectedSavings: "N/A — analysis only",
  },
  {
    name: "optimize",
    command: "gltf-transform optimize input.glb output.glb",
    description: "All-in-one optimization — dedup, prune, resize, compress",
    expectedSavings: "50-80% size reduction",
  },
  {
    name: "dedup",
    command: "gltf-transform dedup input.glb output.glb",
    description: "Remove duplicate accessors, textures, materials",
    expectedSavings: "10-30% reduction",
  },
  {
    name: "prune",
    command: "gltf-transform prune input.glb output.glb",
    description: "Remove unused vertices, textures, nodes",
    expectedSavings: "5-20% reduction",
  },
  {
    name: "resize",
    command: "gltf-transform resize --width 1024 --height 1024 input.glb output.glb",
    description: "Resize textures to max dimensions",
    expectedSavings: "30-60% texture reduction",
  },
  {
    name: "webp",
    command: "gltf-transform webp input.glb output.glb",
    description: "Convert textures to WebP format",
    expectedSavings: "25-35% texture reduction",
  },
  {
    name: "quantize",
    command: "gltf-transform quantize --quantize-position 14 --quantize-normal 10 --quantize-texcoord 12 input.glb output.glb",
    description: "Quantize vertex attributes to integers",
    expectedSavings: "40-60% geometry reduction",
  },
  {
    name: "draco",
    command: "gltf-transform draco input.glb output.glb",
    description: "Compress geometry with Draco",
    expectedSavings: "80-90% geometry reduction",
  },
  {
    name: "meshopt",
    command: "gltf-transform meshopt input.glb output.glb",
    description: "Compress with Meshopt (geometry + textures)",
    expectedSavings: "70-85% total reduction",
  },
  {
    name: "flatten",
    command: "gltf-transform flatten input.glb output.glb",
    description: "Flatten scene hierarchy for simpler loading",
    expectedSavings: "Minor — simplifies structure",
  },
];

/** gltfpack commands — more aggressive optimization. */
export const GLTFPACK_COMMANDS: OptimizationStep[] = [
  {
    name: "basic",
    command: "gltfpack -i input.glb -o output.glb",
    description: "Basic optimization — simplify, quantize, compress",
    expectedSavings: "50-70% reduction",
  },
  {
    name: "aggressive",
    command: "gltfpack -i input.glb -o output.glb -si 0.5 -sa -cc",
    description: "Aggressive — simplify 50%, remove animations, Draco",
    expectedSavings: "70-90% reduction",
  },
  {
    name: "texture-compress",
    command: "gltfpack -i input.glb -o output.glb -tc",
    description: "KTX2 texture compression",
    expectedSavings: "60-80% texture reduction",
  },
  {
    name: "no-animations",
    command: "gltfpack -i input.glb -o output.glb -noq -kn",
    description: "Keep node names, skip quantization",
    expectedSavings: "Variable",
  },
];

/** Recommended pipeline for web. */
export const WEB_PIPELINE = [
  { step: 1, tool: "gltf-transform", command: "inspect", purpose: "Analyze" },
  { step: 2, tool: "gltf-transform", command: "prune", purpose: "Remove unused" },
  { step: 3, tool: "gltf-transform", command: "resize --width 1024 --height 1024", purpose: "Texture size" },
  { step: 4, tool: "gltf-transform", command: "webp", purpose: "Texture format" },
  { step: 5, tool: "gltf-transform", command: "quantize", purpose: "Vertex precision" },
  { step: 6, tool: "gltf-transform", command: "draco OR meshopt", purpose: "Geometry compression" },
] as const;

/** Estimate optimization savings. */
export function estimateSavings(steps: string[]): {
  estimatedReduction: number;
  originalSize: number;
  optimizedSize: number;
} {
  // Rough estimates per step
  const savingsMap: Record<string, number> = {
    dedup: 0.15,
    prune: 0.10,
    resize: 0.40,
    webp: 0.30,
    quantize: 0.50,
    draco: 0.85,
    meshopt: 0.80,
    optimize: 0.65,
  };

  let remaining = 1.0;
  for (const step of steps) {
    const key = Object.keys(savingsMap).find(k => step.includes(k));
    if (key) remaining *= (1 - savingsMap[key]);
  }

  const originalSize = 10 * 1024 * 1024; // assume 10MB
  const optimizedSize = Math.floor(originalSize * remaining);

  return {
    estimatedReduction: (1 - remaining) * 100,
    originalSize,
    optimizedSize,
  };
}

/** Check if model needs optimization. */
export function needsOptimization(stats: {
  fileSize: number;
  vertices: number;
  textures: number;
  animations: number;
}): { needed: boolean; priority: "low" | "medium" | "high"; steps: string[] } {
  const steps: string[] = [];
  let priority: "low" | "medium" | "high" = "low";

  if (stats.fileSize > 5 * 1024 * 1024) {
    steps.push("prune", "resize", "webp", "draco");
    priority = "high";
  } else if (stats.fileSize > 1 * 1024 * 1024) {
    steps.push("prune", "quantize");
    priority = "medium";
  }

  if (stats.vertices > 100000) {
    steps.push("quantize", "draco");
    priority = "high";
  }

  if (stats.textures > 0) {
    steps.push("resize", "webp");
  }

  return {
    needed: steps.length > 0,
    priority,
    steps: [...new Set(steps)],
  };
}
