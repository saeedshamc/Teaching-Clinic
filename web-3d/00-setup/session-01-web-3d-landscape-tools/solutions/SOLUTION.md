# راه‌حل تمرین‌ها — جلسهٔ ۱

## آسان

### ۱. اجرای detectFeatures

```ts
import { detectFeatures } from "./browser-detect";
console.log(detectFeatures());
```

خروجی نمونه:
```json
{ "webgl1": true, "webgl2": true, "webgpu": true, "gpu": {"vendor":"Google Inc.","renderer":"ANGLE (NVIDIA...)","isSoftware":false}, "recommendedBackend":"webgpu" }
```

### ۲. isMobile

```ts
export function isMobile(): boolean {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}
```

### ۳. tier ultra

```ts
case "ultra":
  return { pixelRatioCap: 3, maxLights: 16, shadows: true, postProcessing: true };
```

تست:
```ts
it("ultra tier", () => {
  expect(qualityForTier("ultra").pixelRatioCap).toBe(3);
});
```

## متوسط

### ۴. گسترش report

```ts
export interface FeatureReport {
  // ...existing
  hardwareConcurrency: number;
  deviceMemory?: number;
}

// در detectFeatures:
const report: FeatureReport = {
  // ...
  hardwareConcurrency: navigator.hardwareConcurrency ?? 4,
  deviceMemory: (navigator as any).deviceMemory,
};
```

### ۵. chooseQuality

```ts
export function chooseQuality(tier: PerfTier, reducedMotion: boolean): QualitySettings {
  const q = qualityForTier(tier);
  if (reducedMotion) {
    q.pixelRatioCap = Math.min(q.pixelRatioCap, 1);
    q.postProcessing = false;
  }
  return q;
}
```

### ۶. Probe هر دو context

```ts
// WebGL2 context
const gl2 = canvas.getContext("webgl2");
webgl2 = !!gl2;

// WebGL1 context (canvas جداگانه چون یک canvas فقط یک context type می‌گیرد)
const canvas1 = document.createElement("canvas");
const gl1 = canvas1.getContext("webgl") ?? canvas1.getContext("experimental-webgl");
webgl1 = !!gl1;
```

## سخت

### ۷. BenchmarkRunner

```ts
export class BenchmarkRunner {
  async measure(renderer: any, scene: any, camera: any, frames = 120): Promise<number> {
    const clock = new THREE.Clock();
    let fps = 0;
    for (let i = 0; i < frames; i++) {
      renderer.render(scene, camera);
      await new Promise(r => requestAnimationFrame(r));
    }
    fps = frames / clock.getElapsedTime();
    return fps;
  }
}
```

### ۸. HTML demo

```html
<table id="report"></table>
<button id="bench">Test FPS</button>
<script type="module">
import { detectFeatures } from "./browser-detect";
const report = detectFeatures();
// populate table...
</script>
```

### ۹. Confidence scoring

```ts
export function rendererConfidence(renderer: string): number {
  const lower = renderer.toLowerCase();
  if (lower.includes("swiftshader") || lower.includes("llvmpipe")) return 0.0;
  if (lower.includes("angle") || lower.includes("vulkan") || lower.includes("opengl")) return 0.8;
  if (lower.includes("nvidia") || lower.includes("radeon") || lower.includes("apple")) return 1.0;
  return 0.5; // unknown
}
```
