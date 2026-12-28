# جلسهٔ ۱۳ — Scene، Camera و Renderer: اولین Scene کامل Three.js

## اهداف یادگیری

- `THREE.Scene`، `THREE.PerspectiveCamera`/`OrthographicCamera` و `THREE.WebGLRenderer` را بشناسید.
- یک scene کامل با lighting، shadows و ground بسازید.
- `THREE.Clock` و `requestAnimationFrame` را برای animation loop به‌کار ببرید.
- resize handling و pixel ratio را درست پیاده کنید.

## پیش‌نیازها

- فاز ۱ کامل — به‌خصوص جلسهٔ ۶ (دوربین‌ها) و جلسهٔ ۸ (render loop)

## مدت پیشنهادی

۱٫۵ ساعت

## تئوری

### سه‌گانهٔ اصلی Three.js

```
Scene (دنیای شما) + Camera (دیدگاه) + Renderer ()
```

هر فریم: `renderer.render(scene, camera)` — همه‌چیز در frustum دوربین rasterize می‌شود.

### Scene

`THREE.Scene` یک `Object3D` است که همهٔ objectها را نگه می‌دارد. `scene.background` رنگ/texture/text می‌تواند باشد، `scene.fog` برای depth cueing.

### Camera Types

- **PerspectiveCamera** — realistic، `fov` (field of view) زاویهٔ دید است.
- **OrthographicCamera** — بدون perspective، برای UI، maps، technical views.

### Renderer Settings مهم

```ts
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // retina بدون overkill
renderer.shadowMap.enabled = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;       // رنگ درست
renderer.toneMapping = THREE.ACESFilmicToneMapping;     // cinematic
```

## کد مهم

### main.ts — الگوی کامل

1. `createScene` → background + fog
2. `createCamera` → position + lookAt
3. `createRenderer` → pixel ratio + shadows + color
4. `addGround` + `addLighting` → context
5. `animate()` → clock.getDelta() برای frame-rate independent
6. `resize` listener → aspect + size update

### three-point lighting

- **Key light** — DirectionalLight اصلی با shadow
- **Fill light** — نرم‌تر، از جهت مخالف
- **Rim light** — از پشت برای جدا کردن object از background

## اشتباهات رایج

- ❌ فراموش کردن `camera.aspect` در resize → تصویر کشیده می‌شود.
- ❌ `renderer.setSize` بدون `setPixelRatio` → blurry روی retina.
- ❌ استفاده از `MeshBasicMaterial` برای همه‌چیز → بدون depth/shading.
- ❌ update نکردن `camera.updateProjectionMatrix()` بعد از تغییر fov/aspect.

## نکات Debug

- `scene.children` برای دیدن همهٔ objectها.
- `renderer.info.render.calls` → تعداد draw callها.
- `camera.getWorldDirection()` برای debug orientation.

## Design Notes

- Background تیره + fog → depth و focus روی subject.
- `ACESFilmicToneMapping` رنگ‌های highlight را natural نگه می‌دارد.
- Ground plane با receiveShadow → objectها "روی چیزی" هستند نه معلق.

## جمع‌بندی

- Scene + Camera + Renderer = پایهٔ هر پروژهٔ Three.js.
- Lighting rig سه‌نقطه‌ای برای shading خوب.
- Resize و pixel ratio را از روز اول درست کنید.

## جلسهٔ بعد

جلسهٔ ۱۴ — Animation Loop و Clock.

## لینک‌های مرتبط

- جلسهٔ ۶ — دوربین‌ها و پروجکشن‌ها (تئوری)
- جلسهٔ ۸ — render loop و delta time
- جلسهٔ ۲۶ — responsive و DPR
