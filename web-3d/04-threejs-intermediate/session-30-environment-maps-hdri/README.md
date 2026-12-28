# جلسهٔ ۳۰ — Environment Maps و HDRI Lighting

## اهداف

- HDRI files را با `RGBELoader` لود کنید.
- `PMREMGenerator` برای environment maps بسازید.
- `scene.environment` و `scene.environmentIntensity` را تنظیم کنید.
- Procedural environment maps بسازید.

## پیش‌نیاز

جلسهٔ ۲۹

## مدت

۱٫۵ ساعت

## تئوری

### Why Environment Maps?

PBR materials بدون env map flat هستند — هیچ reflection source وجود ندارد. Env map = "اطلاعات نوری محیط" که به‌صورت image-based lighting (IBL) کار می‌کند.

### HDRI vs LDR

| Format | Range | Use |
|---|---|---|
| .hdr/.exr | High dynamic range | Realistic lighting |
| .jpg/.png | 0-1 | Quick preview، stylized |

HDRI می‌تواند مقادیر >1 داشته باشد — برای bright light sources (خورشید، lamps).

### PMREMGenerator

```ts
const pmrem = new THREE.PMREMGenerator(renderer);
const envMap = pmrem.fromEquirectangular(hdrTexture).texture;
scene.environment = envMap;
```

PMREM = Prefiltered Mipmapped Radiance Environment Map — برای efficient IBL sampling.

### Environment Intensity

```ts
scene.environmentIntensity = 0.5; // dim reflections
scene.environmentIntensity = 2.0; // strong reflections
```

Per-material override:

```ts
material.envMapIntensity = 0.5;
```

## کد مهم

```ts
// Load HDRI
new RGBELoader().load("env.hdr", (tex) => {
  tex.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromEquirectangular(tex).texture;
});

// Room environment (no file needed)
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
scene.environment = pmrem.fromScene(new RoomEnvironment()).texture;
```

## اشتباهات رایج

- ❌ فراموش PMREM — direct texture روی equirectangular mapping کند است.
- ❌ environmentIntensity خیلی بالا → overexposed reflections.
- ❌ استفاده از LDR برای env map → flat، بدون dynamic range.
- ❌ فراموش dispose PMREMGenerator → memory leak.

## Design Notes

- Studio HDRI برای product shots — clean، neutral.
- Outdoor HDRI برای natural scenes — sky + ground.
- Custom env scene برای stylized look — colored panels.

## جمع‌بندی

- Env map = essential برای PBR realism.
- PMREM برای performance.
- HDRI > LDR برای dynamic range.

## جلسهٔ بعد

جلسهٔ ۳۱ — Reflections و Clearcoat.

## لینک‌ها

- جلسهٔ ۲۹ — PBR materials
- جلسهٔ ۴۶ — baking (alternative to real-time env)
- جلسهٔ ۱۶ — materials intro
