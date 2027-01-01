// Compression & runtime optimization — Draco, Meshopt, KTX2, gzip/brotli.
// Estimates compression ratios and decompression cost.

export interface CompressedMesh {
  originalVertices: number;
  originalIndices: number;
  compressedSize: number; // bytes after Draco/Meshopt
  decoder: 'draco' | 'meshopt';
}

export interface CompressedTexture {
  width: number;
  height: number;
  format: 'rgba8' | 'astc' | 'etc1' | 'pvrtc' | 'bc7';
  compressedSize: number;
}

export interface FileCompression {
  originalSize: number;
  compressedSize: number;
  algorithm: 'gzip' | 'brotli' | 'none';
}

// Draco typically achieves 5-10x on geometry
export function estimateDracoSize(originalBytes: number, ratio = 0.15): number {
  return Math.ceil(originalBytes * ratio);
}

// Meshopt is faster decode, slightly larger than Draco
export function estimateMeshoptSize(originalBytes: number, ratio = 0.25): number {
  return Math.ceil(originalBytes * ratio);
}

// KTX2/Basis texture compression — GPU-native
export function estimateKTX2Size(width: number, height: number, format: CompressedTexture['format']): number {
  const bpp: Record<CompressedTexture['format'], number> = {
    rgba8: 4, astc: 1, etc1: 0.5, pvrtc: 1, bc7: 1,
  };
  return Math.ceil(width * height * bpp[format]);
}

// Network compression (gzip/brotli) for JS/JSON
export function estimateNetworkCompression(originalSize: number, algorithm: FileCompression['algorithm']): FileCompression {
  const ratios: Record<FileCompression['algorithm'], number> = {
    none: 1, gzip: 0.3, brotli: 0.22,
  };
  return {
    originalSize,
    compressedSize: Math.ceil(originalSize * ratios[algorithm]),
    algorithm,
  };
}

// Total asset size estimate
export function totalAssetSize(
  geometries: { original: number; compressed: number }[],
  textures: { original: number; compressed: number }[],
): { original: number; compressed: number; savings: number } {
  const orig = [...geometries, ...textures].reduce((s, a) => s + a.original, 0);
  const comp = [...geometries, ...textures].reduce((s, a) => s + a.compressed, 0);
  return { original: orig, compressed: comp, savings: orig > 0 ? 1 - comp / orig : 0 };
}

// Decompression time estimate (ms) — Draco slower, Meshopt faster
export function decompressionTime(compressedBytes: number, decoder: 'draco' | 'meshopt'): number {
  // Draco ~1MB/ms, Meshopt ~3MB/ms on mid-range CPU
  const rate = decoder === 'draco' ? 1 : 3; // MB/ms
  return compressedBytes / (rate * 1024 * 1024) * 1000;
}

// Recommend compression strategy
export function recommendCompression(
  assetType: 'geometry' | 'texture' | 'code',
  target: 'mobile' | 'desktop',
): { method: string; expectedRatio: number } {
  if (assetType === 'geometry') {
    return target === 'mobile'
      ? { method: 'draco + meshopt', expectedRatio: 0.15 }
      : { method: 'draco', expectedRatio: 0.15 };
  }
  if (assetType === 'texture') {
    return target === 'mobile'
      ? { method: 'KTX2/Basis ASTC', expectedRatio: 0.25 }
      : { method: 'KTX2/Basis BC7', expectedRatio: 0.3 };
  }
  return { method: 'brotli', expectedRatio: 0.22 };
}

// Streaming budget — how much can load per second
export function streamingBudget(bandwidthMbps: number): number {
  return bandwidthMbps * 1024 * 1024 / 8; // bytes per second
}
