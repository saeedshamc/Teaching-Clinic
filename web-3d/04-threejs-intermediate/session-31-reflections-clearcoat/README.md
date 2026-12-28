# جلسهٔ ۳۱ — Reflections و Clearcoat

## اهداف

- `clearcoat` و `clearcoatRoughness` را برای glossy layers به‌کار ببرید.
- Reflection types را بشناسید (env map، planar، cube).
- `envMapIntensity` را per-material تنظیم کنید.
- Material factories برای common surfaces بسازید.

## پیش‌نیاز

جلسهٔ ۲۹، ۳۰

## مدت

۱٫۵ ساعت

## تئوری

### Reflection Types

| Type | Implementation | Quality | Cost |
|---|---|---|---|
| Env map reflection | `scene.environment` | Good | Low |
| Planar reflection | `Reflector`/`ReflectorForSSRPass` | Perfect | High |
| Cube camera | `CubeCamera` | Good | Medium |
| SSR | `SSRPass` | Best | Very High |

### Clearcoat — لایهٔ دوم

```ts
clearcoat: 1.0        // مقدار لایهٔ glossy
clearcoatRoughness: 0.1  // چقدر آن لایه rough است
```

Clearcoat یک specular lobe اضافی روی base material می‌گذارد — برای car paint، varnish، lacquer.

### Env Map Intensity

```ts
material.envMapIntensity = 0.5; // subdued reflections
material.envMapIntensity = 2.0; // strong mirror-like
```

Per-material override روی `scene.environment` سراسری.

## کد مهم

```ts
// Car paint — base + clearcoat
new THREE.MeshPhysicalMaterial({
  color: 0xcc0000,
  metalness: 0.3,
  roughness: 0.3,
  clearcoat: 1.0,
  clearcoatRoughness: 0.05,
});

// Chrome — perfect mirror
new THREE.MeshPhysicalMaterial({
  metalness: 1.0,
  roughness: 0.02,
  envMapIntensity: 1.5,
});
```

## اشتباهات رایج

- ❌ clearcoat بدون env map → invisible (به reflection نیاز دارد).
- ❌ roughness=0 برای clearcoat → unrealistic perfect mirror.
- ❌ envMapIntensity خیلی بالا → blown out reflections.
- ❌ فراموش کردن transmission برای glass — فقط clearcoat کافی نیست.

## Design Notes

- Car paint = base color + clearcoat — realistic automotive look.
- Mirror = metalness=1 + roughness=0 + high envMapIntensity.
- Glass = transmission + clearcoat — see-through با glossy surface.

## جمع‌بندی

- Clearcoat برای dual-layer surfaces.
- envMapIntensity per-material برای control.
- Reflection quality وابسته به env map quality.

## جلسهٔ بعد

جلسهٔ ۳۲ — Post-Processing Introduction.

## لینک‌ها

- جلسهٔ ۲۹ — PBR deep dive
- جلسهٔ ۳۰ — environment maps
- جلسهٔ ۳۲ — post-processing (bloom برای emissive)
