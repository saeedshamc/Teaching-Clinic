import { describe, it, expect } from 'vitest';
import { analyzeFrame, analyzeFrames, parseRendererInfo, detectShaderStutter, frameHistogram, type FrameMetrics } from './profiling.js';

const cpuBound: FrameMetrics = { timestamp: 0, cpuTime: 10, gpuTime: 3, drawCalls: 200, triangles: 10000, geometries: 50, textures: 20 };
const gpuBound: FrameMetrics = { timestamp: 0, cpuTime: 2, gpuTime: 12, drawCalls: 10, triangles: 500000, geometries: 5, textures: 5 };
const balanced: FrameMetrics = { timestamp: 0, cpuTime: 6, gpuTime: 6, drawCalls: 50, triangles: 100000, geometries: 20, textures: 10 };

describe('frame analysis', () => {
  it('detects cpu bottleneck', () => {
    expect(analyzeFrame(cpuBound).bottleneck).toBe('cpu');
  });
  it('detects gpu bottleneck', () => {
    expect(analyzeFrame(gpuBound).bottleneck).toBe('gpu');
  });
  it('detects balanced', () => {
    expect(analyzeFrame(balanced).bottleneck).toBe('balanced');
  });
  it('calculates headroom', () => {
    const result = analyzeFrame(balanced);
    expect(result.headroom).toBeCloseTo(16.67 - 12, 1);
  });
});

describe('sequence analysis', () => {
  it('averages multiple frames', () => {
    const frames = [cpuBound, gpuBound, balanced];
    const result = analyzeFrames(frames);
    expect(result.avgCpu).toBeCloseTo((10 + 2 + 6) / 3, 1);
    expect(result.avgGpu).toBeCloseTo((3 + 12 + 6) / 3, 1);
  });
  it('calculates p95', () => {
    const frames = Array.from({ length: 20 }, (_, i) => ({
      timestamp: i, cpuTime: i, gpuTime: 0, drawCalls: 0, triangles: 0, geometries: 0, textures: 0
    }));
    const result = analyzeFrames(frames);
    expect(result.p95Total).toBeGreaterThan(10);
  });
});

describe('renderer info', () => {
  it('parses renderer.info', () => {
    const info = {
      render: { calls: 150, triangles: 50000, points: 0, lines: 0 },
      memory: { geometries: 30, textures: 15 },
      programs: { length: 8 },
    };
    const parsed = parseRendererInfo(info);
    expect(parsed.drawCalls).toBe(150);
    expect(parsed.triangles).toBe(50000);
    expect(parsed.programs).toBe(8);
  });
});

describe('stutter detection', () => {
  it('detects shader compilation stutter', () => {
    const frames = [
      { timestamp: 0, cpuTime: 5, gpuTime: 5, drawCalls: 50, triangles: 1000, geometries: 10, textures: 5 },
      { timestamp: 1, cpuTime: 5, gpuTime: 5, drawCalls: 50, triangles: 1000, geometries: 10, textures: 5 },
      { timestamp: 2, cpuTime: 50, gpuTime: 5, drawCalls: 50, triangles: 1000, geometries: 10, textures: 5 }, // stutter
      { timestamp: 3, cpuTime: 5, gpuTime: 5, drawCalls: 50, triangles: 1000, geometries: 10, textures: 5 },
    ];
    const result = detectShaderStutter(frames);
    expect(result.stutters).toContain(2);
    expect(result.avgWithoutStutter).toBeLessThan(15);
  });
});

describe('histogram', () => {
  it('creates frame time histogram', () => {
    const frames = Array.from({ length: 100 }, (_, i) => ({
      timestamp: i, cpuTime: i % 10, gpuTime: 5, drawCalls: 0, triangles: 0, geometries: 0, textures: 0
    }));
    const hist = frameHistogram(frames, 5);
    expect(hist.length).toBe(5);
    expect(hist.reduce((s, b) => s + b.count, 0)).toBe(100);
  });
});
