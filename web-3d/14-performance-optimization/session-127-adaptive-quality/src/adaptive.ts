// Adaptive quality — dynamic resolution, LOD switching, quality tiers.
// Adjusts rendering quality based on measured frame time.

export type QualityTier = 'low' | 'medium' | 'high' | 'ultra';

export interface QualitySettings {
  pixelRatio: number;
  shadowMapSize: number;
  textureAnisotropy: number;
  antialias: boolean;
  maxLights: number;
  postProcessing: boolean;
}

export interface FrameTimeSample {
  timestamp: number;
  frameTime: number; // ms
}

const TIERS: Record<QualityTier, QualitySettings> = {
  low:    { pixelRatio: 0.5,  shadowMapSize: 512,  textureAnisotropy: 1,  antialias: false, maxLights: 2, postProcessing: false },
  medium: { pixelRatio: 0.75, shadowMapSize: 1024, textureAnisotropy: 4,  antialias: true,  maxLights: 4, postProcessing: false },
  high:   { pixelRatio: 1.0,  shadowMapSize: 2048, textureAnisotropy: 8,  antialias: true,  maxLights: 6, postProcessing: true  },
  ultra:  { pixelRatio: 2.0,  shadowMapSize: 4096, textureAnisotropy: 16, antialias: true,  maxLights: 8, postProcessing: true  },
};

export function getTierSettings(tier: QualityTier): QualitySettings {
  return TIERS[tier];
}

// Dynamic resolution — scale pixel ratio based on frame time
export class DynamicResolution {
  private currentScale = 1.0;
  private targetScale = 1.0;
  private samples: number[] = [];

  constructor(
    private minScale = 0.5,
    private maxScale = 2.0,
    private targetFps = 60,
    private windowSize = 60, // frames
  ) {}

  update(frameTimeMs: number): number {
    this.samples.push(frameTimeMs);
    if (this.samples.length > this.windowSize) this.samples.shift();

    const avgFrameTime = this.samples.reduce((a, b) => a + b) / this.samples.length;
    const targetFrameTime = 1000 / this.targetFps;

    // If consistently above target → reduce resolution
    // If consistently below → increase resolution
    if (avgFrameTime > targetFrameTime * 1.1) {
      this.targetScale = Math.max(this.minScale, this.currentScale * 0.95);
    } else if (avgFrameTime < targetFrameTime * 0.8) {
      this.targetScale = Math.min(this.maxScale, this.currentScale * 1.05);
    }

    // Smooth transition
    this.currentScale += (this.targetScale - this.currentScale) * 0.1;
    return this.currentScale;
  }

  get scale(): number { return this.currentScale; }
}

// Quality tier manager — step up/down based on sustained performance
export class QualityManager {
  private tier: QualityTier = 'high';
  private goodFrames = 0;
  private badFrames = 0;
  private frameTimes: number[] = [];

  constructor(
    private targetFps = 60,
    private upgradeThreshold = 120, // frames of good performance
    private downgradeThreshold = 30, // frames of bad performance
  ) {}

  update(frameTimeMs: number): QualityTier {
    this.frameTimes.push(frameTimeMs);
    if (this.frameTimes.length > 120) this.frameTimes.shift();

    const targetFrameTime = 1000 / this.targetFps;
    const isBad = frameTimeMs > targetFrameTime * 1.2;
    const isGood = frameTimeMs < targetFrameTime * 0.9;

    if (isBad) {
      this.badFrames++;
      this.goodFrames = 0;
    } else if (isGood) {
      this.goodFrames++;
      this.badFrames = 0;
    } else {
      this.goodFrames = Math.max(0, this.goodFrames - 1);
      this.badFrames = Math.max(0, this.badFrames - 1);
    }

    if (this.badFrames >= this.downgradeThreshold) {
      this.tier = this.stepDown(this.tier);
      this.badFrames = 0;
    } else if (this.goodFrames >= this.upgradeThreshold) {
      this.tier = this.stepUp(this.tier);
      this.goodFrames = 0;
    }

    return this.tier;
  }

  private stepDown(tier: QualityTier): QualityTier {
    const order: QualityTier[] = ['ultra', 'high', 'medium', 'low'];
    const idx = order.indexOf(tier);
    return order[Math.min(idx + 1, order.length - 1)];
  }

  private stepUp(tier: QualityTier): QualityTier {
    const order: QualityTier[] = ['ultra', 'high', 'medium', 'low'];
    const idx = order.indexOf(tier);
    return order[Math.max(idx - 1, 0)];
  }

  get currentTier(): QualityTier { return this.tier; }
  get settings(): QualitySettings { return getTierSettings(this.tier); }
}

// Auto-detect initial quality based on device hints
export function detectInitialQuality(): QualityTier {
  if (typeof navigator === 'undefined') return 'high';
  const ua = navigator.userAgent.toLowerCase();
  const isMobile = /android|iphone|ipad|ipod/.test(ua);
  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as any).deviceMemory || 4;

  if (isMobile && (cores <= 4 || memory <= 4)) return 'low';
  if (isMobile) return 'medium';
  if (cores <= 4 || memory <= 4) return 'medium';
  return 'high';
}
