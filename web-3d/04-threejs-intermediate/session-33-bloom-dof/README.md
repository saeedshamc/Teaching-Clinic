# جلسهٔ ۳۳ — Bloom، Depth of Field و SSAO

## اهداف

- UnrealBloomPass و پارامترهایش را بفهمید.
- Depth of Field با BokehPass یا custom shader.
- Film grain و color grading برای cinematic look.
- هزینهٔ این افکت‌ها را ارزیابی کنید.

## پیش‌نیاز

جلسهٔ ۳۲ (post-processing-intro)

## مدت

۲ ساعت

## تئوری

### UnrealBloomPass

```ts
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
const bloom = new UnrealBloomPass(
  new THREE.Vector2(innerWidth, innerHeight),
  strength,   // intensity — معمولاً 0.2–1.0
  radius,     // spread — 0.0–1.0
  threshold   // brightness cutoff — 0.0–1.0
);
```

| Parameter | Effect |
|---|---|
| strength | overall glow intensity |
| radius | how far bloom spreads |
| threshold | only pixels brighter than this bloom |

### BokehPass — Depth of Field

نیاز به depth texture دارد — از `WebGLRenderTarget` با `depthTexture` استفاده کنید:

```ts
const rt = new THREE.WebGLRenderTarget(w, h);
rt.depthTexture = new THREE.DepthTexture(w, h);
renderer.setRenderTarget(rt);
renderer.render(scene, camera);
```

### Film Grain

Noise را با `time` uniform animate کنید — برای analog/cinematic feel.

### Color Grading

Presets: teal-orange، film noir، cyberpunk — lift/gamma/gain یا shadow/highlight tint.

## کد مهم

```ts
composer.addPass(new RenderPass(scene, camera));
composer.addPass(bloomPass);
composer.addPass(dofPass);
composer.addPass(grainPass);
composer.addPass(new OutputPass());
```

## اشتباهات رایج

- ❌ threshold خیلی پایین → کل صحنه می‌درخشد.
- ❌ strength بالا → overexposed، nausea-inducing.
- ❌ DOF بدون depth texture → کار نمی‌کند.
- ❌ grain intensity بالا → distracting.

## Design Notes

- Bloom = "hero moment" — برای logo، sun، neon.
- DOF = focus guide — چشم کاربر را به subject می‌برد.
- Film grain = organic feel — دیجیتال sterile را گرم می‌کند.
- Grading = mood — teal-orange برای sci-fi، noir برای drama.

## جمع‌بندی

- Bloom برای highlights، DOF برای focus، grain برای texture.
- هر کدام یک یا چند pass اضافه می‌کند.

## جلسهٔ بعد

جلسهٔ ۳۴ — SSAO، outlines و color grading پیشرفته.

## لینک‌ها

- جلسهٔ ۳۲ — post-processing-intro
- جلسهٔ ۳۴ — SSAO/outlines/grading
