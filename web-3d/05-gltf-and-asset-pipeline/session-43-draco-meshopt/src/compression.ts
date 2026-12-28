/** Draco and Meshopt compression analysis and configuration. */

export interface CompressionConfig {
  method: "none" | "draco" | "meshopt" | "quantize";
  compressionLevel?: number; // 0-10 for draco, 0-6 for meshopt
  quantizePosition?: number; // bits for position quantization
  quantizeNormal?: number;
  quantizeTexcoord?: number;
  quantizeColor?: number;
  quantizeWeight?: number;
}

/** Compression method comparison. */
export const COMPRESSION_METHODS = {
  none: {
    name: "No compression",
    ratio: 1.0,
    decodeTime: 0,
    gpuUploadTime: "fast",
    compatibility: "all",
    notes: "Largest file, fastest decode",
  },
  draco: {
    name: "Draco",
    ratio: 0.1, // ~90% reduction
    decodeTime: "medium",
    gpuUploadTime: "fast",
    compatibility: "widely supported",
    notes: "Geometry only, needs decoder wasm",
  },
  meshopt: {
    name: "Meshopt",
    ratio: 0.15, // ~85% reduction
    decodeTime: "fast",
    gpuUploadTime: "fastest",
    compatibility: "modern browsers",
    notes: "Geometry + textures, faster decode than draco",
  },
  quantize: {
    name: "Quantization",
    ratio: 0.3, // ~70% reduction
    decodeTime: "none",
    gpuUploadTime: "fast",
    compatibility: "all",
    notes: "Lossy but no decoder needed",
  },
} as const;

/** Estimate compressed size. */
export function estimateCompressedSize(
  originalSize: number,
  method: keyof typeof COMPRESSION_METHODS
): number {
  return Math.floor(originalSize * COMPRESSION_METHODS[method].ratio);
}

/** Recommend compression based on model characteristics. */
export function recommendCompression(stats: {
  vertices: number;
  triangles: number;
  textures: number;
  animations: number;
  targetSize?: number; // target file size in bytes
}): {
  method: keyof typeof COMPRESSION_METHODS;
  reason: string;
  estimatedSize: number;
} {
  const { vertices, triangles, textures, animations, targetSize = 5 * 1024 * 1024 } = stats;

  const originalSize =
    vertices * 32 + // ~32 bytes per vertex (pos + normal + uv)
    triangles * 2 + // indices
    textures * 1024 * 1024 + // ~1MB per texture
    animations * 100 * 1024; // ~100KB per animation

  // High vertex count → meshopt or draco
  if (vertices > 100000) {
    return {
      method: "meshopt",
      reason: "High vertex count — meshopt offers best ratio + decode speed",
      estimatedSize: estimateCompressedSize(originalSize, "meshopt"),
    };
  }

  // Many textures → meshopt (supports texture compression)
  if (textures > 3) {
    return {
      method: "meshopt",
      reason: "Multiple textures — meshopt handles both geometry and textures",
      estimatedSize: estimateCompressedSize(originalSize, "meshopt"),
    };
  }

  // Simple model → quantization enough
  if (vertices < 10000 && textures <= 2) {
    return {
      method: "quantize",
      reason: "Simple model — quantization sufficient, no decoder needed",
      estimatedSize: estimateCompressedSize(originalSize, "quantize"),
    };
  }

  // Default → draco (widely supported)
  return {
    method: "draco",
    reason: "General purpose — good compression, wide support",
    estimatedSize: estimateCompressedSize(originalSize, "draco"),
  };
}

/** Draco compression levels — trade-off speed vs ratio. */
export const DRACO_LEVELS = {
  0: { name: "Fastest", ratio: 0.2, encodeTime: "fast" },
  5: { name: "Balanced", ratio: 0.1, encodeTime: "medium" },
  10: { name: "Smallest", ratio: 0.05, encodeTime: "slow" },
} as const;

/** Meshopt compression levels. */
export const MESHOPT_LEVELS = {
  0: { name: "Fast", ratio: 0.25 },
  3: { name: "Balanced", ratio: 0.15 },
  6: { name: "Max", ratio: 0.08 },
} as const;

/** Quantization bits — precision vs size. */
export function quantizationBits(quality: "low" | "medium" | "high"): {
  position: number;
  normal: number;
  texcoord: number;
  color: number;
} {
  switch (quality) {
    case "low": return { position: 14, normal: 8, texcoord: 10, color: 8 };
    case "medium": return { position: 16, normal: 10, texcoord: 12, color: 10 };
    case "high": return { position: 20, normal: 14, texcoord: 14, color: 12 };
  }
}

/** Check if model needs compression. */
export function needsCompression(stats: {
  vertices: number;
  triangles: number;
  textures: number;
}): { needed: boolean; reason: string } {
  const estimatedSize =
    stats.vertices * 32 + stats.triangles * 2 + stats.textures * 1024 * 1024;

  if (estimatedSize > 10 * 1024 * 1024) {
    return { needed: true, reason: "Model >10MB — compression recommended" };
  }
  if (stats.vertices > 50000) {
    return { needed: true, reason: "High vertex count — Draco/Meshopt helps" };
  }
  return { needed: false, reason: "Model size acceptable" };
}

/** Compression pipeline stages. */
export const COMPRESSION_PIPELINE = [
  { stage: "simplify", description: "Reduce polygon count", tool: "meshoptimizer simplify" },
  { stage: "quantize", description: "Reduce precision", tool: "gltf-transform quantize" },
  { stage: "compress", description: "Geometry compression", tool: "gltfpack / meshopt" },
  { stage: "texture", description: "Texture compression", tool: "KTX2/Basis" },
  { stage: "optimize", description: "Final optimization", tool: "gltf-transform optimize" },
] as const;
