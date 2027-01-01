// Draw call optimization, instancing & batching.

export interface DrawCall {
  objectId: string;
  geometry: string;
  material: string;
  triangles: number;
}

export interface SceneStats {
  totalDrawCalls: number;
  totalTriangles: number;
  uniqueGeometries: number;
  uniqueMaterials: number;
}

// --- Draw call analysis ---

export function analyzeDrawCalls(calls: DrawCall[]): SceneStats {
  const geometries = new Set(calls.map(c => c.geometry));
  const materials = new Set(calls.map(c => c.material));
  
  return {
    totalDrawCalls: calls.length,
    totalTriangles: calls.reduce((sum, c) => sum + c.triangles, 0),
    uniqueGeometries: geometries.size,
    uniqueMaterials: materials.size,
  };
}

// --- Instancing analysis ---

export interface InstancingOpportunity {
  geometry: string;
  material: string;
  count: number; // how many instances
  potentialSavings: number; // draw calls saved
}

// Find instancing opportunities: same geometry+material repeated.
export function findInstancingOpportunities(calls: DrawCall[]): InstancingOpportunity[] {
  const groups = new Map<string, DrawCall[]>();
  
  for (const call of calls) {
    const key = `${call.geometry}:${call.material}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(call);
  }
  
  const opportunities: InstancingOpportunity[] = [];
  
  for (const [key, group] of groups) {
    if (group.length >= 3) { // 3+ = worth instancing
      const [geometry, material] = key.split(':');
      opportunities.push({
        geometry,
        material,
        count: group.length,
        potentialSavings: group.length - 1, // 1 instanced draw call instead of N
      });
    }
  }
  
  return opportunities.sort((a, b) => b.potentialSavings - a.potentialSavings);
}

// --- Batching strategies ---

export interface BatchingResult {
  strategy: 'none' | 'merge-geometry' | 'instancing' | 'texture-atlas';
  before: number;
  after: number;
  savings: number;
  recommendation: string;
}

export function recommendBatching(calls: DrawCall[]): BatchingResult[] {
  const stats = analyzeDrawCalls(calls);
  const opportunities = findInstancingOpportunities(calls);
  
  const results: BatchingResult[] = [];
  
  // Instancing recommendation
  const instancingSavings = opportunities.reduce((sum, o) => sum + o.potentialSavings, 0);
  if (instancingSavings > 0) {
    results.push({
      strategy: 'instancing',
      before: stats.totalDrawCalls,
      after: stats.totalDrawCalls - instancingSavings,
      savings: instancingSavings,
      recommendation: `Use InstancedMesh for ${opportunities.length} geometry+material groups`,
    });
  }
  
  // Merge geometry recommendation
  const uniqueGeoMaterials = new Set(calls.map(c => `${c.geometry}:${c.material}`)).size;
  if (uniqueGeoMaterials < stats.totalDrawCalls * 0.5) {
    results.push({
      strategy: 'merge-geometry',
      before: stats.totalDrawCalls,
      after: uniqueGeoMaterials,
      savings: stats.totalDrawCalls - uniqueGeoMaterials,
      recommendation: 'Merge static geometries with same material',
    });
  }
  
  // Texture atlas recommendation
  if (stats.uniqueMaterials > 10) {
    results.push({
      strategy: 'texture-atlas',
      before: stats.uniqueMaterials,
      after: Math.ceil(stats.uniqueMaterials / 4),
      savings: stats.uniqueMaterials - Math.ceil(stats.uniqueMaterials / 4),
      recommendation: 'Create texture atlas to reduce material count',
    });
  }
  
  return results;
}

// --- Draw call budget check ---

export function checkDrawCallBudget(calls: DrawCall[], budget = 100): {
  passed: boolean;
  current: number;
  excess: number;
  suggestions: string[];
} {
  const stats = analyzeDrawCalls(calls);
  const over = stats.totalDrawCalls > budget;
  
  const suggestions: string[] = [];
  if (over) {
    const opportunities = findInstancingOpportunities(calls);
    if (opportunities.length > 0) {
      suggestions.push(`Instance ${opportunities.length} groups to save ${opportunities.reduce((s, o) => s + o.potentialSavings, 0)} draw calls`);
    }
    suggestions.push('Merge static geometries');
    suggestions.push('Use texture atlas for materials');
    suggestions.push('Implement LOD for distant objects');
    suggestions.push('Use frustum culling');
  }
  
  return {
    passed: !over,
    current: stats.totalDrawCalls,
    excess: Math.max(0, stats.totalDrawCalls - budget),
    suggestions,
  };
}

// --- Estimate performance impact ---

export function estimateFrameTime(drawCalls: number, avgTrianglesPerCall: number): {
  estimatedMs: number;
  bottleneck: 'cpu' | 'gpu' | 'balanced';
} {
  // Rough estimates: ~0.01ms per draw call (CPU), ~0.0001ms per triangle (GPU)
  const cpuTime = drawCalls * 0.01;
  const gpuTime = drawCalls * avgTrianglesPerCall * 0.0001;
  const total = cpuTime + gpuTime;
  
  return {
    estimatedMs: total,
    bottleneck: cpuTime > gpuTime ? 'cpu' : 'gpu',
  };
}
