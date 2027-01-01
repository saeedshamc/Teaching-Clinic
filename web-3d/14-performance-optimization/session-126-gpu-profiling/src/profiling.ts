// GPU profiling — frame time analysis, bottleneck detection, renderer.info parsing.
// Works with Three.js renderer.info or synthetic frame data.

export interface FrameMetrics {
  timestamp: number;
  cpuTime: number;   // ms spent in JS/CPU
  gpuTime: number;   // ms spent in GPU (estimated or measured)
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
}

export interface BottleneckAnalysis {
  bottleneck: 'cpu' | 'gpu' | 'balanced' | 'unknown';
  cpuRatio: number;   // cpuTime / total
  gpuRatio: number;   // gpuTime / total
  frameBudget: number; // 16.67ms for 60fps
  headroom: number;    // ms remaining
}

// Analyze a single frame
export function analyzeFrame(m: FrameMetrics): BottleneckAnalysis {
  const total = m.cpuTime + m.gpuTime;
  const cpuRatio = total > 0 ? m.cpuTime / total : 0;
  const gpuRatio = total > 0 ? m.gpuTime / total : 0;

  let bottleneck: 'cpu' | 'gpu' | 'balanced' | 'unknown' = 'unknown';
  if (total === 0) bottleneck = 'unknown';
  else if (cpuRatio > 0.7) bottleneck = 'cpu';
  else if (gpuRatio > 0.7) bottleneck = 'gpu';
  else bottleneck = 'balanced';

  const frameBudget = 1000 / 60; // 16.67ms
  const headroom = frameBudget - total;

  return { bottleneck, cpuRatio, gpuRatio, frameBudget, headroom };
}

// Analyze a sequence of frames
export function analyzeFrames(frames: FrameMetrics[]): {
  avgCpu: number; avgGpu: number; avgTotal: number;
  p95Total: number; bottleneck: string; fps: number;
} {
  if (frames.length === 0) return { avgCpu: 0, avgGpu: 0, avgTotal: 0, p95Total: 0, bottleneck: 'unknown', fps: 0 };

  const totals = frames.map(f => f.cpuTime + f.gpuTime).sort((a, b) => a - b);
  const p95Index = Math.floor(totals.length * 0.95);
  const p95Total = totals[Math.min(p95Index, totals.length - 1)];

  const avgCpu = frames.reduce((s, f) => s + f.cpuTime, 0) / frames.length;
  const avgGpu = frames.reduce((s, f) => s + f.gpuTime, 0) / frames.length;
  const avgTotal = frames.reduce((s, f) => s + f.cpuTime + f.gpuTime, 0) / frames.length;

  // Most common bottleneck
  const bottlenecks = frames.map(f => analyzeFrame(f).bottleneck);
  const counts = bottlenecks.reduce((acc, b) => ({ ...acc, [b]: (acc[b] || 0) + 1 }), {} as Record<string, number>);
  const bottleneck = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];

  return {
    avgCpu, avgGpu, avgTotal,
    p95Total,
    bottleneck,
    fps: avgTotal > 0 ? 1000 / avgTotal : 0,
  };
}

// Renderer.info parser (Three.js)
export interface RendererInfo {
  render: { calls: number; triangles: number; points: number; lines: number };
  memory: { geometries: number; textures: number };
  programs: { length: number };
}

export function parseRendererInfo(info: RendererInfo): {
  drawCalls: number; triangles: number; geometries: number; textures: number; programs: number;
} {
  return {
    drawCalls: info.render.calls,
    triangles: info.render.triangles,
    geometries: info.memory.geometries,
    textures: info.memory.textures,
    programs: info.programs.length,
  };
}

// Detect shader compilation stutter
export function detectShaderStutter(frames: FrameMetrics[]): { stutters: number[]; avgWithoutStutter: number } {
  const totals = frames.map(f => f.cpuTime + f.gpuTime);
  const avg = totals.reduce((a, b) => a + b) / totals.length;
  const threshold = avg * 2; // 2x average = stutter
  const stutters = totals.map((t, i) => t > threshold ? i : -1).filter(i => i >= 0);
  const normalFrames = totals.filter(t => t <= threshold);
  const avgWithoutStutter = normalFrames.length > 0
    ? normalFrames.reduce((a, b) => a + b) / normalFrames.length
    : avg;
  return { stutters, avgWithoutStutter };
}

// Frame time histogram
export function frameHistogram(frames: FrameMetrics[], buckets = 10): { range: number; count: number }[] {
  const totals = frames.map(f => f.cpuTime + f.gpuTime);
  const min = Math.min(...totals);
  const max = Math.max(...totals);
  const bucketSize = (max - min) / buckets || 1;
  const hist = Array.from({ length: buckets }, (_, i) => ({
    range: min + i * bucketSize,
    count: 0,
  }));
  totals.forEach(t => {
    const idx = Math.min(Math.floor((t - min) / bucketSize), buckets - 1);
    hist[idx].count++;
  });
  return hist;
}
