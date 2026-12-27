/**
 * Draw call analysis and optimization suggestions.
 * Simulates what renderer.info.render.calls counts and suggests
 * batching/instancing strategies.
 */

export interface MeshDesc {
  name: string;
  geometry: string;    // e.g. "BoxGeometry", "SphereGeometry"
  material: string;    // e.g. "MeshStandardMaterial"
  count: number;       // number of instances/meshes sharing this desc
  vertices: number;    // vertices per mesh
  triangles: number;   // triangles per mesh
  transparent?: boolean;
  castShadow?: boolean;
  receiveShadow?: boolean;
}

export interface DrawCallReport {
  totalDrawCalls: number;
  totalTriangles: number;
  totalVertices: number;
  byMaterial: Record<string, number>;
  suggestions: string[];
  estimatedFPS: "high" | "medium" | "low";
}

/** Analyze a scene's meshes and produce draw call report. */
export function analyzeScene(meshes: MeshDesc[]): DrawCallReport {
  let totalDrawCalls = 0;
  let totalTriangles = 0;
  let totalVertices = 0;
  const byMaterial: Record<string, number> = {};
  const suggestions: string[] = [];

  for (const m of meshes) {
    totalDrawCalls += m.count;
    totalTriangles += m.triangles * m.count;
    totalVertices += m.vertices * m.count;
    byMaterial[m.material] = (byMaterial[m.material] ?? 0) + m.count;
  }

  // Heuristics for suggestions
  const geoCounts = new Map<string, number>();
  const matCounts = new Map<string, number>();
  for (const m of meshes) {
    geoCounts.set(m.geometry, (geoCounts.get(m.geometry) ?? 0) + m.count);
    matCounts.set(m.material, (matCounts.get(m.material) ?? 0) + m.count);
  }
  const maxSameGeo = Math.max(...geoCounts.values());
  const maxSameMat = Math.max(...matCounts.values());

  if (totalDrawCalls > 500) {
    suggestions.push(`High draw calls (${totalDrawCalls}). Consider instancing or merging geometries.`);
  }
  if (maxSameGeo > 10) {
    suggestions.push(`${maxSameGeo} meshes share '${[...geoCounts.entries()].sort((a,b)=>b[1]-a[1])[0][0]}' — use InstancedMesh for instancing.`);
  }
  if (maxSameMat > 10 && geoCounts.size > 3) {
    suggestions.push("Many meshes share a material — merge geometries to cut draw calls.");
  }
  if (geoCounts.size > 10 && totalDrawCalls > 50) {
    suggestions.push("Many unique geometries — merge static meshes with BufferGeometryUtils.mergeGeometries.");
  }
  if (Object.keys(byMaterial).length > 5) {
    suggestions.push("Many materials — use texture atlases or shared materials to reduce state changes.");
  }
  if (totalTriangles > 1_000_000) {
    suggestions.push("Over 1M triangles — use LOD, mesh decimation, or frustum culling.");
  }
  if (totalVertices > 2_000_000) {
    suggestions.push("High vertex count — check for duplicate geometry, use indexed geometry.");
  }
  const transparentCount = meshes.filter((m) => m.transparent).reduce((s, m) => s + m.count, 0);
  if (transparentCount > 50) {
    suggestions.push("Many transparent objects — sort back-to-front or use opaque proxies.");
  }

  const estimatedFPS = totalDrawCalls < 200 && totalTriangles < 500_000 ? "high"
    : totalDrawCalls < 500 && totalTriangles < 2_000_000 ? "medium"
    : "low";

  return {
    totalDrawCalls, totalTriangles, totalVertices,
    byMaterial, suggestions, estimatedFPS,
  };
}

/** Suggest optimization strategy for a mesh group. */
export function suggestOptimization(meshes: MeshDesc[]): string {
  const sameGeo = meshes.every((m) => m.geometry === meshes[0].geometry);
  const sameMat = meshes.every((m) => m.material === meshes[0].material);
  const count = meshes.reduce((s, m) => s + m.count, 0);

  if (sameGeo && sameMat && count > 10) {
    return "InstancedMesh — single draw call for all instances";
  }
  if (sameMat && count > 5) {
    return "Merge geometries — BufferGeometryUtils.mergeGeometries (same material)";
  }
  if (count > 1) {
    return "Batch by material — group meshes sharing material to reduce state changes";
  }
  return "Individual meshes are fine — focus on other optimizations";
}

/** Estimate GPU memory for geometries and textures. */
export function estimateMemory(meshes: MeshDesc[], textureMB = 0): {
  geometryMB: number; textureMB: number; totalMB: number;
} {
  // Rough: 3 floats per vertex * 4 bytes + index buffer
  const geometryBytes = meshes.reduce((s, m) => {
    const perMesh = m.vertices * 3 * 4 + m.triangles * 3 * 4; // pos + normal + uv + indices
    return s + perMesh * m.count;
  }, 0);
  const geometryMB = geometryBytes / (1024 * 1024);
  const r = (n: number) => Math.round(n * 10000) / 10000;
  return {
    geometryMB: r(geometryMB),
    textureMB,
    totalMB: r(geometryMB + textureMB),
  };
}
