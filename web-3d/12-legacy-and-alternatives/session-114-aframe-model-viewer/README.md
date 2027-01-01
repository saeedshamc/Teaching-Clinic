# جلسهٔ ۱۱۴ — A-Frame & model-viewer

## اهداف

- A-Frame: HTML declarative 3D برای VR/AR.
- `<model-viewer>`: Google web component برای product viewers.
- چه زمانی این ابزارها بهتر از Three.js هستند.
- Variant پشتیبانی در model-viewer.

## پیش‌نیاز

جلسهٔ ۱۱۳ (babylon-playcanvas)

## مدت

۱ ساعت

## تئوری

### A-Frame

A-Frame یک framework روی Three.js است که 3D را به **HTML** تبدیل می‌کند:

```html
<a-scene>
  <a-box position="0 1 0" color="#4a90e2"></a-box>
  <a-sphere position="2 1 0" radius="0.5"></a-sphere>
  <a-entity gltf-model="url(/model.glb)"></a-entity>
</a-scene>
```

#### مزایا

- **HTML-based**: اگر HTML بلدید، A-Frame بلدید.
- **WebXR built-in**: VR/AR بدون کد اضافه.
- **Components**: `AFRAME.registerComponent` برای custom logic.
- **Fast prototyping**: scene را مثل HTML بنویسید.

#### محدودیت‌ها

- Customization محدود (shaders, complex logic).
- Performance ceiling (روی Three.js سوار است).
- Bundle ~500KB.

### `<model-viewer>`

Web component گوگل برای نمایش glTF/glb models:

```html
<model-viewer
  src="/models/chair.glb"
  alt="A chair"
  camera-controls
  auto-rotate
  environment-image="neutral"
></model-viewer>
```

#### ویژگی‌ها

- **Single tag**: بدون build step.
- **AR support**: `ar` attribute برای WebXR.
- **Variants**: `variant-name` برای product configurators.
- **Events**: `load`, `camera-change`, `click`.
- **Small bundle**: ~200KB.

#### محدودیت‌ها

- Single model focus (نه full scene).
- Limited scene graph.
- No custom shaders.

### چه زمانی استفاده کنیم؟

| Scenario | Tool | Why |
|---|---|---|
| E-commerce product page | model-viewer | Drop-in, AR, variants |
| Quick VR prototype | A-Frame | HTML-based, WebXR |
| Blog post embed | model-viewer | Single tag |
| Custom 3D experience | Three.js | Full control |
| Design team no-code | Spline | Visual editor |

## کد مهم

```html
<!-- model-viewer with variants -->
<model-viewer src="/product.glb" camera-controls>
  <button slot="variant-swatch" data-variant-name="red">Red</button>
  <button slot="variant-swatch" data-variant-name="blue">Blue</button>
</model-viewer>

<!-- A-Frame component -->
<script>
AFRAME.registerComponent('spin', {
  tick: function(time, delta) {
    this.el.object3D.rotation.y += delta / 1000;
  }
});
</script>
<a-box spin></a-box>
```

## اشتباهات رایج

- ❌ استفاده از A-Frame برای complex game → performance issues.
- ❌ استفاده از model-viewer برای multi-object scene → limited.
- ❌ فراموش کردن `alt` text → accessibility.
- ❌ bundle size ignore → mobile users.
- ❌ assumption این ابزارها جایگزین Three.js هستند → برای simple cases هستند.

## Design Notes

- A-Frame = Three.js for HTML developers.
- model-viewer = glTF viewer as web component.
- Spline = no-code visual editor.
- Three.js = full control.
- Choose based on complexity، نه hype.

## جمع‌بندی

- A-Frame = HTML declarative 3D.
- model-viewer = drop-in product viewer.
- Spline = no-code visual editor.
- Three.js = full control.
- Simple tools برای simple problems.

## جلسهٔ بعد

جلسهٔ ۱۱۵ — Spline & No-Code Tools (پایان فاز ۸).

## لینک‌ها

- جلسهٔ ۱۱۳ — babylon-playcanvas
- جلسهٔ ۱۱۲ — three-legacy-migration
- جلسهٔ ۱۰۰ — audio-reactive-motion
