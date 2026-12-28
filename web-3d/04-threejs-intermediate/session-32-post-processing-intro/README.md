# جلسهٔ ۳۲ — Post-Processing Introduction

## اهداف

- `EffectComposer` و `RenderPass` را بشناسید.
- Custom shader passes بسازید.
- `OutputPass` برای color management درست.
- Performance implications post-processing را درک کنید.

## پیش‌نیاز

جلسهٔ ۲۱ (color management)

## مدت

۱٫۵ ساعت

## تئوری

### EffectComposer Pipeline

```
Scene → RenderPass → [ShaderPass1] → [ShaderPass2] → ... → OutputPass → Screen
```

هر pass یک fullscreen quad است که texture قبلی را می‌گیرد و خروجی می‌دهد.

### Pass Types

| Pass | Purpose | Cost |
|---|---|---|
| RenderPass | scene → texture | baseline |
| ShaderPass | custom effect | +1 draw call |
| UnrealBloomPass | glow/bloom | expensive |
| BokehPass | depth of field | expensive |
| SSAOPass | ambient occlusion | very expensive |
| OutputPass | color space conversion | required |

### OutputPass — مهم!

بدون OutputPass، color management درست کار نمی‌کند — tone mapping و color space conversion در این pass انجام می‌شود.

```ts
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new OutputPass()); // always last
```

### Custom Shader Pass

```ts
const pass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, amount: { value: 1.0 } },
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = ...; }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float amount; varying vec2 vUv; void main() { ... }`,
});
composer.addPass(pass);
```

## کد مهم

```ts
const composer = new EffectComposer(renderer);
composer.setSize(innerWidth, innerHeight);
composer.addPass(new RenderPass(scene, camera));
// Add effects here
composer.addPass(new OutputPass());

function animate() {
  composer.render(); // not renderer.render()
}
```

## اشتباهات رایج

- ❌ فراموش OutputPass → رنگ‌ها غلط.
- ❌ استفاده از renderer.render() به‌جای composer.render().
- ❌ setSize روی renderer به‌جای composer → broken layout.
- ❌ passes زیاد → performance hit (هر pass یک fullscreen draw call).

## Design Notes

- Post-processing = cinematic look — ولی expensive.
- RenderPass + OutputPass = minimum viable pipeline.
- Custom shaders برای unique effects — see فاز ۷.

## جمع‌بندی

- EffectComposer = post-processing pipeline.
- OutputPass always last.
- Each pass = fullscreen quad processing.

## جلسهٔ بعد

جلسهٔ ۳۳ — Bloom، Depth of Field و SSAO.

## لینک‌ها

- جلسهٔ ۳۳ — bloom/DOF/SSAO
- جلسهٔ ۷۱ — procedural textures in shaders
- جلسهٔ ۷۲ — custom post-processing shaders
