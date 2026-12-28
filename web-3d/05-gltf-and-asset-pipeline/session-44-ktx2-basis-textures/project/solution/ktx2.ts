/** KTX2/Basis Universal texture compression analysis. */

export interface TextureInfo {
  width: number;
  height: number;
  format: "png" | "jpg" | "webp" | "ktx2";
  hasMipmaps?: boolean;
  colorSpace?: "srgb" | "linear";
}

/** KTX2 format features. */
export const KTX2_FEATURES = {
  compression: "Basis Universal (ETC1S or UASTC)",
  mipmaps: "built-in",
  compressionRatio: "6-8x smaller than PNG",
  gpuUpload: "compressed texture — no decode needed",
  browserSupport: "WebGL2 + WebGPU",
  transcoders: "DXT, BC7, ETC2, ASTC, PVRTC",
} as const;

/** Basis Universal modes. */
export const BASIS_MODES = {
  ETC1S: {
    name: "ETC1S",
    description: "S3TC/ETC — smaller files, faster encode",
    quality: "good for diffuse/albedo",
    size: "smallest",
    useFor: ["baseColor", "emissive", "opacity"],
  },
  UASTC: {
    name: "UASTC",
    description: "BC7/ASTC — higher quality, larger files",
    quality: "best quality, supports HDR",
    size: "larger than ETC1S",
    useFor: ["normalMaps", "metallicRoughness", "orm"],
  },
} as const;

/** Estimate texture sizes for different formats. */
export function estimateTextureSize(
  width: number,
  height: number,
  format: "png" | "jpg" | "webp" | "ktx2-etc1s" | "ktx2-uastc"
): number {
  const pixels = width * height;
  const bytesPerPixel: Record<string, number> = {
    "png": 4, // RGBA uncompressed estimate
    "jpg": 0.5, // compressed estimate
    "webp": 0.3,
    "ktx2-etc1s": 0.125, // ~8:1 compression
    "ktx2-uastc": 0.25, // ~4:1 compression
  };
  return Math.floor(pixels * (bytesPerPixel[format] ?? 1));
}

/** Recommend texture format based on usage. */
export function recommendTextureFormat(usage: {
  type: "baseColor" | "normal" | "metallicRoughness" | "emissive" | "occlusion" | "orm";
  hasAlpha?: boolean;
  isHDR?: boolean;
  targetSize?: number;
}): {
  format: "ktx2-etc1s" | "ktx2-uastc" | "webp" | "png";
  reason: string;
} {
  const { type, hasAlpha, isHDR } = usage;

  // HDR requires UASTC
  if (isHDR) {
    return { format: "ktx2-uastc", reason: "HDR textures require UASTC for quality" };
  }

  // Normal/ORM maps need quality
  if (type === "normal" || type === "orm" || type === "metallicRoughness") {
    return { format: "ktx2-uastc", reason: "Data textures need UASTC quality" };
  }

  // Color textures can use ETC1S
  if (type === "baseColor" || type === "emissive" || type === "occlusion") {
    if (hasAlpha) {
      return { format: "ktx2-etc1s", reason: "ETC1S supports alpha, good for color" };
    }
    return { format: "ktx2-etc1s", reason: "ETC1S best for color textures" };
  }

  return { format: "webp", reason: "Fallback for simple cases" };
}

/** Texture budget calculator. */
export function textureBudget(totalVRAMMB: number, otherUsageMB: number): {
  textureBudgetMB: number;
  recommendedTextures: number;
  maxTextureSize: number;
} {
  // Inputs are in MB; reserve ~60% of remaining VRAM for textures
  const availableMB = Math.max(0, totalVRAMMB - otherUsageMB);
  const textureBudgetMB = availableMB * 0.6;

  return {
    textureBudgetMB,
    recommendedTextures: Math.floor(textureBudgetMB / 4), // ~4MB per texture avg
    maxTextureSize: Math.floor(Math.sqrt(textureBudgetMB * 1024 * 1024 / 4)), // RGBA 8-bit
  };
}

/** Power-of-two check — required for mipmaps. */
export function isPowerOfTwo(n: number): boolean {
  return n > 0 && (n & (n - 1)) === 0;
}

/** Optimal texture size recommendations. */
export function optimalTextureSize(
  displaySize: number,
  maxDPR: number = 2
): number {
  // Next power of 2 >= displaySize * maxDPR
  const needed = Math.ceil(displaySize * maxDPR);
  let size = 1;
  while (size < needed) size *= 2;
  return Math.min(size, 4096); // cap at 4K
}

/** KTX2 file structure offsets. */
export const KTX2_HEADER_SIZE = 80; // bytes
export const KTX2_IDENTIFIER = [0xAB, 0x4B, 0x54, 0x58, 0x20, 0x32, 0x30, 0xBB, 0x0D, 0x0A, 0x1A, 0x0A];

/** Check if buffer is KTX2 file. */
export function isKTX2(buffer: ArrayBuffer): boolean {
  const bytes = new Uint8Array(buffer, 0, 12);
  return KTX2_IDENTIFIER.every((b, i) => bytes[i] === b);
}

/** KTX2 supercompression modes. */
export const SUPERCOMPRESSION = {
  NONE: 0,
  BASISLZ: 1,
  ZSTD: 2,
} as const;

/** Texture compression quality presets. */
export const QUALITY_PRESETS = {
  low: { uastcQuality: 0, etc1sQuality: 0, size: "smallest" },
  medium: { uastcQuality: 128, etc1sQuality: 128, size: "balanced" },
  high: { uastcQuality: 255, etc1sQuality: 255, size: "best" },
} as const;
