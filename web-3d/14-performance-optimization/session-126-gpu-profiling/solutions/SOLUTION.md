# راه‌حل تمرین‌های جلسهٔ ۱۲۶

## ۱. Frame analysis

```ts
analyzeFrame({ cpuTime: 10, gpuTime: 5, ... }).bottleneck === 'cpu'
// cpuRatio = 10/15 = 0.67 — borderline, might be 'balanced'
// Try cpuTime=12, gpuTime=3 → cpuRatio=0.8 → 'cpu'
```

## ۲. Renderer info

```ts
const info = {
  render: { calls: 100, triangles: 50000, points: 0, lines: 0 },
  memory: { geometries: 20, textures: 10 },
  programs: { length: 5 },
};
parseRendererInfo(info).drawCalls === 100;
```

## ۳. Sequence analysis

```ts
const frames = Array.from({length: 10}, (_, i) => ({
  cpuTime: i * 2, gpuTime: 10 - i, ...
}));
const result = analyzeFrames(frames);
// avgCpu = 9, avgGpu = 5.5
```

## ۴. Stutter detection

```ts
const frames = [
  { cpuTime: 5, gpuTime: 5, ... },
  { cpuTime: 5, gpuTime: 5, ... },
  { cpuTime: 50, gpuTime: 5, ... }, // stutter
];
detectShaderStutter(frames).stutters.includes(2); // true
```

## ۵. Histogram

```ts
const frames = Array.from({length: 100}, (_, i) => ({
  cpuTime: i < 90 ? 8 : 20, gpuTime: 8, ...
}));
const hist = frameHistogram(frames, 5);
// Most frames in first bucket, some in last
```

## ۶. Bottleneck switch

```ts
const frames = [
  { cpuTime: 12, gpuTime: 3, ... }, // cpu
  { cpuTime: 2, gpuTime: 12, ... }, // gpu
];
analyzeFrames(frames).bottleneck // 'balanced' or mixed
```

## ۷. Real profiler

```ts
class FrameProfiler {
  private frames: FrameMetrics[] = [];
  private lastTime = 0;
  constructor(private renderer: THREE.WebGLRenderer) {}
  tick() {
    const now = performance.now();
    this.frames.push({
      timestamp: now,
      cpuTime: now - this.lastTime,
      gpuTime: 0, // estimate or use EXT_disjoint_timer_query
      drawCalls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
      geometries: this.renderer.info.memory.geometries,
      textures: this.renderer.info.memory.textures,
    });
    this.lastTime = now;
  }
}
```

## ۸. Spector integration

```ts
class GLCallLogger {
  private calls: string[] = [];
  log(method: string, args: any[]) {
    this.calls.push(`${method}(${args.map(a => JSON.stringify(a)).join(', ')})`);
  }
  export() { return this.calls.join('\n'); }
}
```
