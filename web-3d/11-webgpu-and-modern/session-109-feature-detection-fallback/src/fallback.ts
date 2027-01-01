// Feature detection & graceful fallback — WebGPU → WebGL2 → Canvas2D strategy.

export interface GPUCapabilities {
  webgpu: boolean;
  webgl2: boolean;
  webgl1: boolean;
  webgpuFeatures: Set<string>;
  maxTextureSize: number;
  maxSamples: number;
  floatTextures: boolean;
  instancing: boolean;
  sRGB: boolean;
}

export type QualityTier = 'high' | 'medium' | 'low' | 'minimal';

export interface RendererChoice {
  backend: 'webgpu' | 'webgl2' | 'webgl1' | 'canvas2d' | 'none';
  tier: QualityTier;
  features: Set<string>;
  warnings: string[];
}

// --- Detection (browser-safe) ---

export function detectCapabilities(env: {
  navigator?: { gpu?: unknown };
  document?: { createElement?: (tag: string) => unknown };
} = globalThis as never): GPUCapabilities {
  const caps: GPUCapabilities = {
    webgpu: false,
    webgl2: false,
    webgl1: false,
    webgpuFeatures: new Set(),
    maxTextureSize: 0,
    maxSamples: 0,
    floatTextures: false,
    instancing: false,
    sRGB: false,
  };

  // WebGPU
  caps.webgpu = !!env.navigator?.gpu;

  // WebGL — try creating contexts
  if (env.document?.createElement) {
    try {
      const canvas = env.document.createElement('canvas') as HTMLCanvasElement;
      const gl2 = canvas.getContext('webgl2') as WebGL2RenderingContext | null;
      if (gl2) {
        caps.webgl2 = true;
        caps.maxTextureSize = gl2.getParameter(gl2.MAX_TEXTURE_SIZE) as number;
        caps.maxSamples = gl2.getParameter(gl2.MAX_SAMPLES) as number;
        caps.floatTextures = !!gl2.getExtension('OES_texture_float');
        caps.instancing = true; // WebGL2 has instancing
        caps.sRGB = true;
      }
      const gl1 = canvas.getContext('webgl') as WebGLRenderingContext | null;
      if (gl1) caps.webgl1 = true;
    } catch {
      // No WebGL at all
    }
  }

  return caps;
}

// --- Backend selection ---

export function chooseBackend(caps: GPUCapabilities, prefs: {
  preferWebGPU?: boolean;
  minTier?: QualityTier;
  requireFloatTextures?: boolean;
  requireInstancing?: boolean;
} = {}): RendererChoice {
  const warnings: string[] = [];
  const features = new Set<string>();

  // Tier from capabilities
  let tier: QualityTier = 'minimal';
  if (caps.webgpu) tier = 'high';
  else if (caps.webgl2 && caps.maxTextureSize >= 4096) tier = 'medium';
  else if (caps.webgl2 || caps.webgl1) tier = 'low';

  // Apply minimum tier requirement
  const tierOrder: QualityTier[] = ['minimal', 'low', 'medium', 'high'];
  const minIdx = tierOrder.indexOf(prefs.minTier ?? 'minimal');
  const tierIdx = tierOrder.indexOf(tier);
  if (tierIdx < minIdx) {
    return { backend: 'none', tier: 'minimal', features, warnings: ['GPU below minimum tier'] };
  }

  // Feature requirements
  if (prefs.requireFloatTextures && !caps.floatTextures) {
    warnings.push('float textures not supported');
  }
  if (prefs.requireInstancing && !caps.instancing) {
    warnings.push('instancing not supported');
  }

  // Select backend
  if (prefs.preferWebGPU !== false && caps.webgpu) {
    features.add('webgpu');
    features.add('compute');
    features.add('storage-buffers');
    return { backend: 'webgpu', tier: 'high', features, warnings };
  }

  if (caps.webgl2) {
    features.add('webgl2');
    if (caps.floatTextures) features.add('float-textures');
    if (caps.instancing) features.add('instancing');
    if (caps.maxSamples >= 4) features.add('msaa');
    return { backend: 'webgl2', tier: tier === 'high' ? 'medium' : tier, features, warnings };
  }

  if (caps.webgl1) {
    features.add('webgl1');
    return { backend: 'webgl1', tier: 'low', features, warnings };
  }

  // Last resort: Canvas2D
  warnings.push('No WebGL/WebGPU — falling back to Canvas2D');
  return { backend: 'canvas2d', tier: 'minimal', features, warnings };
}

// --- Progressive enhancement ---

export interface Scene {
  objects: { id: string; complexity: 'simple' | 'medium' | 'complex' }[];
}

// Reduce scene complexity based on tier.
export function adaptSceneForTier(scene: Scene, tier: QualityTier): Scene {
  const maxComplexity = tier === 'high' ? 'complex' : tier === 'medium' ? 'medium' : 'simple';
  const order = { simple: 0, medium: 1, complex: 2 };
  const maxOrder = order[maxComplexity];
  return {
    objects: scene.objects.filter(o => order[o.complexity] <= maxOrder),
  };
}

// --- Fallback chain ---

export class RendererFallback {
  private attempts: string[] = [];
  private current: RendererChoice | null = null;

  constructor(private caps: GPUCapabilities) {}

  async init(): Promise<RendererChoice> {
    // Try WebGPU first
    if (this.caps.webgpu) {
      this.attempts.push('webgpu');
      this.current = chooseBackend(this.caps, { preferWebGPU: true });
      if (this.current.backend === 'webgpu') return this.current;
    }

    // Fallback to WebGL2
    if (this.caps.webgl2) {
      this.attempts.push('webgl2');
      this.current = chooseBackend(this.caps, { preferWebGPU: false });
      return this.current;
    }

    // Fallback to WebGL1
    if (this.caps.webgl1) {
      this.attempts.push('webgl1');
      this.current = { backend: 'webgl1', tier: 'low', features: new Set(['webgl1']), warnings: ['WebGL1 only'] };
      return this.current;
    }

    // Last resort
    this.attempts.push('canvas2d');
    this.current = { backend: 'canvas2d', tier: 'minimal', features: new Set(), warnings: ['Canvas2D fallback'] };
    return this.current;
  }

  getAttempts() { return [...this.attempts]; }
  getCurrent() { return this.current; }
}

// --- Device pixel ratio adaptation ---

export function optimalDPR(tier: QualityTier, nativeDPR: number, maxDPR = 2): number {
  const caps: Record<QualityTier, number> = {
    high: maxDPR,
    medium: Math.min(maxDPR, 1.5),
    low: 1,
    minimal: 1,
  };
  return Math.min(nativeDPR, caps[tier]);
}
