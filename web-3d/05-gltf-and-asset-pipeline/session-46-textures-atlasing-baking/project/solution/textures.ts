/** Texture atlasing, sizing and baking helpers. */

export interface TextureAtlasConfig {
  maxSize: number; // e.g., 2048
  padding: number; // pixels between textures
  format: "png" | "webp" | "ktx2";
}

/** Atlas packing result. */
export interface AtlasLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
}

/** Simple shelf packing algorithm for texture atlas. */
export function packTextures(
  textures: { name: string; width: number; height: number }[],
  config: TextureAtlasConfig
): { atlasWidth: number; atlasHeight: number; layout: AtlasLayout[] } {
  const { maxSize, padding } = config;
  const sorted = [...textures].sort((a, b) => b.height - a.height); // sort by height desc

  const layout: AtlasLayout[] = [];
  let x = padding;
  let y = padding;
  let shelfHeight = 0;
  let atlasWidth = padding;
  let atlasHeight = padding;

  for (const tex of sorted) {
    const w = tex.width + padding * 2;
    const h = tex.height + padding * 2;

    // Check if fits in current shelf
    if (x + w > maxSize) {
      // New shelf
      x = padding;
      y += shelfHeight;
      shelfHeight = 0;
    }

    // Check if exceeds max height
    if (y + h > maxSize) {
      // Atlas full — return what we have
      break;
    }

    layout.push({
      name: tex.name,
      x: x + padding,
      y: y + padding,
      width: tex.width,
      height: tex.height,
    });

    x += w;
    shelfHeight = Math.max(shelfHeight, h);
    atlasWidth = Math.max(atlasWidth, x);
    atlasHeight = Math.max(atlasHeight, y + shelfHeight);
  }

  return {
    atlasWidth: Math.min(atlasWidth, maxSize),
    atlasHeight: Math.min(atlasHeight, maxSize),
    layout,
  };
}

/** Optimal texture size for target display. */
export function optimalTextureSize(
  displayWidth: number,
  displayHeight: number,
  maxDPR = 2,
  maxSize = 4096
): { width: number; height: number } {
  const w = Math.ceil(displayWidth * maxDPR);
  const h = Math.ceil(displayHeight * maxDPR);

  // Round to power of 2
  const pow2 = (n: number) => {
    let p = 1;
    while (p < n) p *= 2;
    return Math.min(p, maxSize);
  };

  return { width: pow2(w), height: pow2(h) };
}

/** Texture memory estimate. */
export function textureMemorySize(
  width: number,
  height: number,
  format: "rgba8" | "rgb8" | "rgba4" | "rgb565" | "bc1" | "bc3" | "etc1" | "astc"
): number {
  const pixels = width * height;
  const bytesPerPixel: Record<string, number> = {
    "rgba8": 4,
    "rgb8": 3,
    "rgba4": 2,
    "rgb565": 2,
    "bc1": 0.5, // DXT1
    "bc3": 1,   // DXT5
    "etc1": 0.5,
    "astc": 1,  // 4x4 block
  };
  return Math.floor(pixels * (bytesPerPixel[format] ?? 4));
}

/** UV atlas coordinates. */
export function atlasUV(
  layout: AtlasLayout,
  atlasWidth: number,
  atlasHeight: number,
  u: number,
  v: number
): { u: number; v: number } {
  return {
    u: (layout.x + u * layout.width) / atlasWidth,
    v: (layout.y + v * layout.height) / atlasHeight,
  };
}

/** Baking types. */
export const BAKING_TYPES = {
  "lightmap": {
    description: "Baked lighting — static light contribution",
    textureCount: 1,
    resolution: "2048-4096",
    useFor: "Static scenes, architecture",
  },
  "ambientOcclusion": {
    description: "Baked AO — contact shadows",
    textureCount: 1,
    resolution: "1024-2048",
    useFor: "Adding depth without realtime cost",
  },
  "normalMap": {
    description: "Baked high-poly detail onto low-poly",
    textureCount: 1,
    resolution: "2048-4096",
    useFor: "Detailed surfaces on simple geometry",
  },
  "curvature": {
    description: "Baked curvature — edge wear, dirt",
    textureCount: 1,
    resolution: "1024-2048",
    useFor: "Material variation, wear effects",
  },
} as const;

/** Lightmap UV requirements. */
export function lightmapUVRequirements(): {
  noOverlaps: boolean;
  padding: number;
  resolution: string;
} {
  return {
    noOverlaps: true, // critical — overlapping UVs = bleeding
    padding: 4, // pixels minimum
    resolution: "2048 minimum for quality",
  };
}

/** Texture budget for a scene. */
export function sceneTextureBudget(options: {
  totalVRAM: number;
  geometryMemory: number;
  renderTargets: number;
}): {
  textureBudgetMB: number;
  maxTextures: number;
  recommendation: string;
} {
  const { totalVRAM, geometryMemory, renderTargets } = options;
  const availableMB = totalVRAM - geometryMemory - renderTargets;
  const textureBudgetMB = availableMB * 0.4; // 40% for textures

  return {
    textureBudgetMB,
    maxTextures: Math.floor(textureBudgetMB / 2), // ~2MB avg per texture
    recommendation: textureBudgetMB > 500
      ? "High budget — can use 2K-4K textures"
      : textureBudgetMB > 100
      ? "Medium budget — 1K-2K textures"
      : "Low budget — 512-1K textures, aggressive compression",
  };
}
