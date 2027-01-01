/** Product viewer asset preparation. */

/** Product viewer requirements. */
export interface ProductViewerSpec {
  maxPolygons: number;
  maxTextures: number;
  maxFileSizeMB: number;
  requiresUV: boolean;
  requiresPBR: boolean;
  animationRequired: boolean;
}

/** Default product viewer spec. */
export const DEFAULT_PRODUCT_SPEC: ProductViewerSpec = {
  maxPolygons: 50000,
  maxTextures: 4,
  maxFileSizeMB: 5,
  requiresUV: true,
  requiresPBR: true,
  animationRequired: false,
};

/** Check product against spec. */
export function checkProductSpec(product: {
  polygons: number;
  textures: number;
  fileSizeMB: number;
  hasUV: boolean;
  hasPBR: boolean;
  hasAnimation: boolean;
}, spec: ProductViewerSpec = DEFAULT_PRODUCT_SPEC): {
  passes: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  if (product.polygons > spec.maxPolygons) {
    issues.push(`Too many polygons: ${product.polygons} > ${spec.maxPolygons}`);
  }
  if (product.textures > spec.maxTextures) {
    issues.push(`Too many textures: ${product.textures} > ${spec.maxTextures}`);
  }
  if (product.fileSizeMB > spec.maxFileSizeMB) {
    issues.push(`File too large: ${product.fileSizeMB}MB > ${spec.maxFileSizeMB}MB`);
  }
  if (spec.requiresUV && !product.hasUV) {
    issues.push("Missing UVs — required for PBR materials");
  }
  if (spec.requiresPBR && !product.hasPBR) {
    issues.push("Missing PBR materials");
  }
  if (spec.animationRequired && !product.hasAnimation) {
    issues.push("Missing animations — required for product viewer");
  }

  return { passes: issues.length === 0, issues };
}

/** Product viewer camera setup. */
export const PRODUCT_CAMERA = {
  fov: 35,
  position: [0, 0, 5],
  target: [0, 0, 0],
  near: 0.1,
  far: 100,
};

/** Product viewer lighting setup. */
export const PRODUCT_LIGHTING = {
  key: {
    type: "DirectionalLight",
    intensity: 2,
    position: [5, 5, 5],
    castShadow: true,
  },
  fill: {
    type: "DirectionalLight",
    intensity: 0.5,
    position: [-5, 3, 5],
    castShadow: false,
  },
  rim: {
    type: "DirectionalLight",
    intensity: 1,
    position: [0, 5, -5],
    castShadow: false,
  },
  environment: {
    type: "Environment",
    preset: "studio",
    intensity: 0.5,
  },
};

/** Product viewer features. */
export const PRODUCT_VIEWER_FEATURES = {
  rotate: "OrbitControls or custom drag",
  zoom: "Scroll or pinch",
  reset: "Button to reset view",
  autoRotate: "Optional auto-rotation",
  explode: "Exploded view for parts",
  colorPicker: "Material color selection",
  annotations: "Hotspots for features",
  comparison: "Side-by-side comparison",
};

/** Optimize product for web. */
export function optimizeProduct(product: {
  polygons: number;
  textures: number;
  fileSizeMB: number;
}): {
  optimized: boolean;
  recommendations: string[];
} {
  const recommendations: string[] = [];

  if (product.polygons > 100000) {
    recommendations.push("Decimate geometry — use Blender Decimate modifier");
  }
  if (product.textures > 4) {
    recommendations.push("Atlas textures — combine into single texture");
  }
  if (product.fileSizeMB > 5) {
    recommendations.push("Compress textures — use KTX2 or WebP");
    recommendations.push("Enable Draco compression for geometry");
  }

  return {
    optimized: recommendations.length === 0,
    recommendations,
  };
}
