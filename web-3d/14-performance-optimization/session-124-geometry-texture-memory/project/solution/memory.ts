// Geometry & texture memory analysis.
// Estimates GPU memory usage from geometry attributes and texture sizes.

export interface GeometryInfo {
  name: string;
  vertexCount: number;
  indexCount: number; // 0 if non-indexed
  attributes: { name: string; itemSize: number }[];
}

export interface TextureInfo {
  name: string;
  width: number;
  height: number;
  format: 'rgba8' | 'rgb8' | 'rgba32f' | 'etc1' | 'astc' | 'pvrtc';
  mipmaps: boolean;
}

// Bytes per pixel for each format
const FORMAT_BYTES: Record<TextureInfo['format'], number> = {
  rgba8: 4,
  rgb8: 3,
  rgba32f: 16,
  etc1: 0.5,   // ~4bpp compressed
  astc: 1,     // ~8bpp compressed (varies)
  pvrtc: 1,    // ~4bpp compressed
};

export function geometryBytes(g: GeometryInfo): number {
  // positions (3) + normals (3) + uvs (2) = 8 floats * 4 bytes by default
  // plus custom attributes
  const attrFloats = g.attributes.reduce((sum, a) => sum + a.itemSize, 0);
  const vertexBytes = g.vertexCount * attrFloats * 4;
  const indexBytes = g.indexCount * 2; // Uint16
  return vertexBytes + indexBytes;
}

export function textureBytes(t: TextureInfo): number {
  const bpp = FORMAT_BYTES[t.format];
  let bytes = t.width * t.height * bpp;
  if (t.mipmaps) bytes *= 4 / 3; // mipmaps add ~33%
  return Math.ceil(bytes);
}

export function totalMemory(geometries: GeometryInfo[], textures: TextureInfo[]): { geometry: number; textures: number; total: number } {
  const g = geometries.reduce((s, geo) => s + geometryBytes(geo), 0);
  const t = textures.reduce((s, tex) => s + textureBytes(tex), 0);
  return { geometry: g, textures: t, total: g + t };
}

// Budget check
export interface MemoryBudget { geometry: number; textures: number; total: number; }

export function checkMemoryBudget(mem: { geometry: number; textures: number; total: number }, budget: MemoryBudget): { passed: boolean; over: string[] } {
  const over: string[] = [];
  if (mem.geometry > budget.geometry) over.push('geometry');
  if (mem.textures > budget.textures) over.push('textures');
  if (mem.total > budget.total) over.push('total');
  return { passed: over.length === 0, over };
}

// Find largest textures
export function largestTextures(textures: TextureInfo[], n: number): TextureInfo[] {
  return [...textures].sort((a, b) => textureBytes(b) - textureBytes(a)).slice(0, n);
}

// Find highest-poly geometry
export function highestPoly(geometries: GeometryInfo[]): GeometryInfo | null {
  if (geometries.length === 0) return null;
  return geometries.reduce((a, b) => (geometryBytes(b) > geometryBytes(a) ? b : a));
}

// Estimate texture memory for a typical PBR material
export function pbrTextureMemory(baseColor: TextureInfo, normal: TextureInfo, orm: TextureInfo): number {
  return textureBytes(baseColor) + textureBytes(normal) + textureBytes(orm);
}

// Recommend texture compression
export function recommendTextureFormat(t: TextureInfo, target: 'mobile' | 'desktop'): TextureInfo['format'] {
  const isLarge = t.width * t.height > 1024 * 1024;
  if (target === 'mobile') return isLarge ? 'astc' : 'etc1';
  return isLarge ? 'astc' : 'rgba8';
}
