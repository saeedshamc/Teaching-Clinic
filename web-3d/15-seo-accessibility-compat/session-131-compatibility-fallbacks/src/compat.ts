// Compatibility & fallbacks — feature detection, graceful degradation,
// no-WebGL fallback, low-power mode.

export interface FeatureSupport {
  webgl2: boolean;
  webgpu: boolean;
  webxr: boolean;
  offscreenCanvas: boolean;
  workers: boolean;
  webgl2Compute: boolean;
  compressedTextures: boolean;
}

// Feature detection — runs in browser, returns safe defaults in Node
export function detectFeatures(): FeatureSupport {
  if (typeof document === 'undefined') {
    return {
      webgl2: false, webgpu: false, webxr: false,
      offscreenCanvas: false, workers: false,
      webgl2Compute: false, compressedTextures: false,
    };
  }

  const canvas = document.createElement('canvas');
  const gl2 = canvas.getContext('webgl2');
  const hasWebGPU = 'gpu' in navigator;
  const hasXR = 'xr' in navigator;
  const hasOffscreen = typeof OffscreenCanvas !== 'undefined';
  const hasWorkers = typeof Worker !== 'undefined';
  const hasCompute = !!gl2?.getExtension('EXT_color_buffer_float');

  // Check compressed texture support
  let compressedTextures = false;
  if (gl2) {
    const formats = gl2.getSupportedExtensions();
    compressedTextures = formats?.some(f =>
      f.includes('COMPRESSED_TEXTURE') || f.includes('WEBGL_compressed_texture')
    ) ?? false;
  }

  return {
    webgl2: !!gl2,
    webgpu: hasWebGPU,
    webxr: hasXR,
    offscreenCanvas: hasOffscreen,
    workers: hasWorkers,
    webgl2Compute: hasCompute,
    compressedTextures,
  };
}

// Fallback strategy decision
export type FallbackLevel = 'full' | 'reduced' | 'static' | 'message';

export function determineFallbackLevel(features: FeatureSupport): FallbackLevel {
  if (features.webgpu || features.webgl2) return 'full';
  if (features.webgl2 || features.compressedTextures) return 'reduced';
  return 'static'; // no WebGL at all
}

// Low-power mode detection
export function isLowPowerMode(): boolean {
  if (typeof navigator === 'undefined') return false;
  // Battery API
  if ('getBattery' in navigator) {
    return (navigator as any).getBattery().then((b: any) => b.level < 0.2 || !b.charging);
  }
  // Save-Data header
  const connection = (navigator as any).connection;
  if (connection?.saveData) return true;
  return false;
}

// prefers-reduced-data detection
export function prefersReducedData(): boolean {
  if (typeof navigator === 'undefined') return false;
  const connection = (navigator as any).connection;
  return connection?.saveData === true;
}

// Graceful degradation — what features to disable
export interface DegradationPlan {
  shadows: boolean;
  postProcessing: boolean;
  antialiasing: boolean;
  maxPixelRatio: number;
  textureQuality: 'high' | 'medium' | 'low';
  animationQuality: 'full' | 'reduced' | 'none';
}

export function getDegradationPlan(features: FeatureSupport, lowPower = false): DegradationPlan {
  if (features.webgpu && !lowPower) {
    return { shadows: true, postProcessing: true, antialiasing: true, maxPixelRatio: 2, textureQuality: 'high', animationQuality: 'full' };
  }
  if (features.webgl2 && !lowPower) {
    return { shadows: true, postProcessing: true, antialiasing: true, maxPixelRatio: 1.5, textureQuality: 'high', animationQuality: 'full' };
  }
  if (features.webgl2 && lowPower) {
    return { shadows: false, postProcessing: false, antialiasing: false, maxPixelRatio: 1, textureQuality: 'medium', animationQuality: 'reduced' };
  }
  // No WebGL2 — basic fallback
  return { shadows: false, postProcessing: false, antialiasing: false, maxPixelRatio: 1, textureQuality: 'low', animationQuality: 'none' };
}

// Static fallback HTML for no-WebGL
export function staticFallback(productName: string, imageUrl: string): string {
  return `
<div class="static-fallback">
  <img src="${imageUrl}" alt="${productName}" />
  <p>Interactive 3D view is not available on this device.</p>
  <p>View the ${productName} in our <a href="/gallery">photo gallery</a>.</p>
</div>
`.trim();
}

// Feature support report
export function supportReport(features: FeatureSupport): string {
  return [
    `WebGL2: ${features.webgl2 ? '✅' : '❌'}`,
    `WebGPU: ${features.webgpu ? '✅' : '❌'}`,
    `WebXR: ${features.webxr ? '✅' : '❌'}`,
    `OffscreenCanvas: ${features.offscreenCanvas ? '✅' : '❌'}`,
    `Workers: ${features.workers ? '✅' : '❌'}`,
    `Compressed Textures: ${features.compressedTextures ? '✅' : '❌'}`,
  ].join('\n');
}
