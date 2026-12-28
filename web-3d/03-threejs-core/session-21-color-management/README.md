# جلسهٔ ۲۱ — Color Management و Tone Mapping

## اهداف

- Color spaceهای sRGB و Linear را درک کنید.
- `outputColorSpace` و `toneMapping` را درست تنظیم کنید.
- رنگ‌های HDR و emissive را با tone mapping درست نمایش دهید.
- `color.convertSRGBToLinear()` را بفهمید.

## پیش‌نیاز

جلسهٔ ۱۶، ۲۰

## مدت

۱ ساعت

## تئوری

### چرا Color Management مهم است؟

بدون آن، رنگ‌ها یا خیلی روشن (clipped) یا خیلی تیره (washed out) به نظر می‌رسند. Workflow درست:

```
sRGB texture → Linear workflow → Lighting → Tone mapping → sRGB output
```

### Color Space Pipeline

1. **Texture loading:** `tex.colorSpace = SRGBColorSpace` — decoder sRGB→Linear
2. **Internal:** Three.js در Linear space کار می‌کند
3. **Output:** `renderer.outputColorSpace = SRGBColorSpace` — encoder Linear→sRGB
4. **Tone mapping:** قبل از output، HDR values را به LDR compress می‌کند

### Tone Mapping Types

| Type | حس | استفاده |
|---|---|---|
| NoToneMapping | خام، clipped | debugging |
| ACESFilmic | film-like، natural | **recommended** |
| AgX | modern، filmic | newer projects |
| Neutral | hue-preserving | product viz |
| Reinhard | ساده، قدیمی | legacy |

###HDR و Emissive

```ts
material.emissiveIntensity = 2.0; // >1 = HDR
// بدون tone mapping → clipped white blobs
// با ACES → natural glow
```

## کد مهم

```ts
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

// For textures:
texture.colorSpace = THREE.SRGBColorSpace; // color textures
// NOT for normal/roughness maps!
```

## اشتباهات رایج

- ❌ فراموش `colorSpace` روی texture → رنگ متفاوت در dev vs prod.
- ❌ استفاده از sRGB برای data textures (normal، roughness) → artifacts.
- ❌ `toneMappingExposure` خیلی بالا → overexposed.
- ❌ فرض اینکه hex color در Three.js sRGB است — در r152+ باید `convertSRGBToLinear` شود.

## Design Notes

- ACESFilmic برای most cases — natural highlight rolloff.
- AgX برای newer look — slightly different contrast.
- Warm/cool color temperature برای mood (golden hour vs blue hour).

## جمع‌بندی

- sRGB input → Linear processing → tone mapped → sRGB output.
- ACESFilmic = default برای realistic.
- Emissive intensity >1 برای HDR glow.

## جلسهٔ بعد

جلسهٔ ۲۲ — Controls: OrbitControls و سایر controls.

## لینک‌ها

- جلسهٔ ۱۶ — materials (color property)
- جلسهٔ ۲۰ — textures (colorSpace روی texture)
- جلسهٔ ۳۰ — environment maps ( lighting از HDRI)
