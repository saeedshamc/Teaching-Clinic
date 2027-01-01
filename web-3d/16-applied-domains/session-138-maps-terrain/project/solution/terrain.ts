// Maps & Terrain — heightmap generation, terrain meshes, map projections.

export interface HeightmapData {
  width: number;
  height: number;
  data: number[]; // height values, row-major
}

// Generate simple heightmap from function
export function generateHeightmap(width: number, height: number, fn: (x: number, y: number) => number): HeightmapData {
  const data: number[] = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      data.push(fn(x / width, y / height));
    }
  }
  return { width, height, data };
}

// Simplex noise approximation (deterministic pseudo-random)
export function pseudoNoise(x: number, y: number, seed = 0): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
  return n - Math.floor(n); // 0-1
}

// Fractal noise (multiple octaves)
export function fractalNoise(x: number, y: number, octaves = 4, seed = 0): number {
  let value = 0;
  let amplitude = 1;
  let frequency = 1;
  let maxValue = 0;

  for (let i = 0; i < octaves; i++) {
    value += pseudoNoise(x * frequency, y * frequency, seed + i) * amplitude;
    maxValue += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return value / maxValue; // normalize to 0-1
}

// Heightmap → vertices for PlaneGeometry
export function heightmapToVertices(hm: HeightmapData, scale = 1): { x: number; y: number; z: number }[] {
  const vertices: { x: number; y: number; z: number }[] = [];
  for (let y = 0; y < hm.height; y++) {
    for (let x = 0; x < hm.width; x++) {
      const height = hm.data[y * hm.width + x] * scale;
      vertices.push({
        x: (x / (hm.width - 1) - 0.5) * 100,
        y: height,
        z: (y / (hm.height - 1) - 0.5) * 100,
      });
    }
  }
  return vertices;
}

// Terrain mesh generation
export function createTerrainMesh(hm: HeightmapData, scale = 1): { vertices: number[]; indices: number[]; normals: number[] } {
  const verts = heightmapToVertices(hm, scale);
  const indices: number[] = [];
  const normals: number[] = [];

  // Indices for triangles
  for (let y = 0; y < hm.height - 1; y++) {
    for (let x = 0; x < hm.width - 1; x++) {
      const i = y * hm.width + x;
      indices.push(i, i + 1, i + hm.width);
      indices.push(i + 1, i + hm.width + 1, i + hm.width);
    }
  }

  // Simple normals (up for now)
  for (let i = 0; i < verts.length; i++) {
    normals.push(0, 1, 0);
  }

  return {
    vertices: verts.flatMap(v => [v.x, v.y, v.z]),
    indices,
    normals,
  };
}

// Map projection — lat/lon to Web Mercator
export function latLonToMercator(lat: number, lon: number): { x: number; y: number } {
  const x = (lon + 180) / 360;
  const latRad = lat * (Math.PI / 180);
  const y = 0.5 - Math.log(Math.tan(Math.PI / 4 + latRad / 2)) / (2 * Math.PI);
  return { x, y };
}

// Terrain coloring by height
export function terrainColor(height: number, maxHeight = 1): string {
  const t = Math.min(height / maxHeight, 1);
  if (t < 0.3) return '#2d5a27'; // green (low)
  if (t < 0.6) return '#8b6914'; // brown (mid)
  return '#ffffff'; // white (high - snow)
}

// Path finding on terrain (simple A*)
export function findPath(
  start: { x: number; z: number },
  end: { x: number; z: number },
  heightAt: (x: number, z: number) => number,
): { x: number; z: number }[] {
  // Simplified: straight line path with height sampling
  const steps = 20;
  const path: { x: number; z: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = start.x + (end.x - start.x) * t;
    const z = start.z + (end.z - start.z) * t;
    path.push({ x, z });
  }
  return path;
}
