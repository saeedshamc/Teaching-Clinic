# دموی ۹ — Post-Processing Pipeline

دموی واقعی از جلسات ۳۲–۳۴ (post-processing): bloom، depth of field، vignette، exposure.

## اجرا

```bash
cd web-3d/demos/post-processing
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

- `EffectComposer` با زنجیرهٔ passها: Render → Bloom → DoF → Vignette → Output
- `UnrealBloomPass` — فقط پیکسل‌های emissive می‌درخشند (threshold=0.15)
- `BokehPass` — depth of field با focus/aperture
- `ShaderPass` سفارشی — vignette با GLSL
- `OutputPass` — tone mapping درست در انتهای زنجیره
- toggle هر pass + exposure slider — دیدن هزینه/فایدهٔ هر افکت
- `composer.render()` به‌جای `renderer.render()`
