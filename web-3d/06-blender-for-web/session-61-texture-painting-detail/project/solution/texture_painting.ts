/** Texture painting and detail techniques for web 3D. */

/** Texture map types and their uses. */
export const TEXTURE_MAPS = {
  baseColor: {
    name: "Base Color",
    description: "Diffuse/albedo color without lighting",
    channels: "RGB",
    sRGB: true,
    typicalSize: 2048,
  },
  normal: {
    name: "Normal Map",
    description: "Surface detail without geometry",
    channels: "RGB",
    sRGB: false,
    typicalSize: 2048,
  },
  roughness: {
    name: "Roughness",
    description: "Surface roughness/smoothness",
    channels: "G",
    sRGB: false,
    typicalSize: 1024,
  },
  metallic: {
    name: "Metallic",
    description: "Metal vs dielectric",
    channels: "B",
    sRGB: false,
    typicalSize: 1024,
  },
  ao: {
    name: "Ambient Occlusion",
    description: "Contact shadows and crevices",
    channels: "R",
    sRGB: false,
    typicalSize: 1024,
  },
  height: {
    name: "Height/Displacement",
    description: "Parallax and tessellation",
    channels: "G",
    sRGB: false,
    typicalSize: 1024,
  },
} as const;

/** Check texture map configuration. */
export function checkTextureMaps(maps: {
  hasBaseColor: boolean;
  hasNormal: boolean;
  hasRoughness: boolean;
  hasMetallic: boolean;
  hasAO: boolean;
}): {
  complete: boolean;
  missing: string[];
  recommendations: string[];
} {
  const missing: string[] = [];
  const recommendations: string[] = [];

  if (!maps.hasBaseColor) missing.push("Base Color");
  if (!maps.hasNormal) {
    missing.push("Normal Map");
    recommendations.push("Add normal map for surface detail");
  }
  if (!maps.hasRoughness) {
    missing.push("Roughness");
    recommendations.push("Add roughness map for material variation");
  }
  if (!maps.hasMetallic) {
    missing.push("Metallic");
    recommendations.push("Add metallic map if material has metal parts");
  }
  if (!maps.hasAO) {
    missing.push("AO");
    recommendations.push("Add AO for contact shadows");
  }

  return {
    complete: missing.length === 0,
    missing,
    recommendations,
  };
}

/** Texture resolution guidelines. */
export function getTextureResolution(objectSize: number, cameraDistance: number): {
  recommended: number;
  minimum: number;
} {
  // Simple heuristic: closer objects need higher res
  const ratio = cameraDistance / objectSize;
  if (ratio < 2) return { recommended: 4096, minimum: 2048 };
  if (ratio < 5) return { recommended: 2048, minimum: 1024 };
  if (ratio < 10) return { recommended: 1024, minimum: 512 };
  return { recommended: 512, minimum: 256 };
}

/** Texture compression options. */
export const TEXTURE_COMPRESSION = {
  png: { lossless: true, size: "large", web: "good" },
  webp: { lossless: false, size: "medium", web: "excellent" },
  ktx2: { lossless: false, size: "small", web: "excellent", gpu: "compressed" },
  basis: { lossless: false, size: "small", web: "excellent", gpu: "compressed" },
} as const;

/** Detail techniques comparison. */
export const DETAIL_TECHNIQUES = {
  geometry: {
    description: "Actual geometry detail",
    cost: "High",
    quality: "Best",
    useCase: "Hero objects, close-up",
  },
  normalMap: {
    description: "Fake surface detail",
    cost: "Low",
    quality: "Good",
    useCase: "Most surfaces",
  },
  parallax: {
    description: "Height-based offset",
    cost: "Medium",
    quality: "Good",
    useCase: "Ground, walls",
  },
  tessellation: {
    description: "GPU subdivision",
    cost: "High",
    quality: "Best",
    useCase: "Close-up hero",
  },
  decals: {
    description: "Projected textures",
    cost: "Low",
    quality: "Good",
    useCase: "Damage, wear, text",
  },
} as const;
