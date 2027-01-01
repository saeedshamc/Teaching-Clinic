# جلسهٔ ۱۲۶ — GPU Profiling

## اهداف

- `renderer.info` و frame metrics analysis.
- Bottleneck detection (CPU vs GPU).
- Shader stutter detection.
- Frame time histogram.

## پیش‌نیاز

جلسهٔ ۱۲۵ (compression-runtime)

## مدت

۱ ساعت

## تئوری

### چه چیزی Profile می‌کنیم؟

| Metric | Meaning | Tool |
|---|---|---|
| `renderer.info.render.calls` | Draw calls | Three.js |
| `renderer.info.render.triangles` | Triangle count | Three.js |
| `renderer.info.memory` | GPU memory | Three.js |
| Frame time | ms per frame | `performance.now()` |
| GPU time | Actual GPU work | Spector.js, browser tools |

### Bottleneck Detection

```
cpuRatio = cpuTime / (cpuTime + gpuTime)
gpuRatio = gpuTime / (cpuTime + gpuTime)

cpuRatio > 0.7 → CPU bound (too many draw calls, JS work)
gpuRatio > 0.7 → GPU bound (too many triangles, complex shaders)
else → balanced
```

### Shader Stutter

وقتی shader جدید compile می‌شود → sudden frame time spike. Detection: frame time > 2× average.

### Spector.js

ابزار Chrome/Firefox برای capture WebGL calls — می‌بینید exact GPU commands.

## کد مهم

```ts
// Per-frame metrics
const frame: FrameMetrics = {
  timestamp: performance.now(),
  cpuTime: measureCpuTime(),
  gpuTime: estimateGpuTime(),
  drawCalls: renderer.info.render.calls,
  triangles: renderer.info.render.triangles,
  geometries: renderer.info.memory.geometries,
  textures: renderer.info.memory.textures,
};

// Analyze
const analysis = analyzeFrame(frame);
console.log(`Bottleneck: ${analysis.bottleneck}, Headroom: ${analysis.headroom}ms`);

// Detect stutter
const { stutters } = detectShaderStutter(frameHistory);
if (stutters.length > 0) console.log('Shader stutter at frames:', stutters);
```

## اشتباهات رایج

- ❌ Profile در dev mode → overhead متفاوت.
- ❌ فقط یک frame → noise.
- ❌ Ignoring p95 → average پنهان می‌کند.
- ❌ بدون Spector → حدس می‌زنید.
- ❌ Profile روی laptop قوی → mobile متفاوت.

## Design Notes

- p95 مهم‌تر از average.
- Shader stutter = lazy compile → precompile.
- GPU time hard to measure → estimate.
- Spector = ground truth.
- Profile early, profile often.

## جمع‌بندی

- Frame metrics = cpuTime + gpuTime + drawCalls + triangles.
- Bottleneck = ratio analysis.
- Stutter = 2× average frame time.
- Histogram = distribution view.
- Spector = deep dive.

## جلسهٔ بعد

جلسهٔ ۱۲۷ — Adaptive Quality.

## لینک‌ها

- جلسهٔ ۱۲۵ — compression-runtime
- جلسهٔ ۱۲۷ — adaptive-quality
- جلسهٔ ۱۲۶ — این جلسه
