# جلسهٔ ۱۹ — Lights و Shadows

## اهداف

- انواع نورها (Ambient، Directional، Point، Spot) را بشناسید.
- Three-point lighting rig را پیاده کنید.
- Shadow maps را تنظیم کنید (bias، mapSize، camera bounds).
- Lighting mood برای visual design انتخاب کنید.

## پیش‌نیاز

جلسهٔ ۱۳، ۱۶

## مدت

۱٫۵ ساعت

## تئوری

### Light Types

| Type | رفتار | استفاده |
|---|---|---|
| AmbientLight | uniform، بدون direction | base illumination |
| DirectionalLight | parallel rays، مثل خورشید | key light اصلی |
| PointLight | omni-directional | lamps، fire |
| SpotLight | cone با penumbra | stage، flashlight |
| HemisphereLight | sky/ground gradient | outdoor ambient |
| RectAreaLight | rectangular area | soft studio |

### Three-Point Lighting

```
Key light  — DirectionalLight از یک سو (با shadow)
Fill light — DirectionalLight از سوی مخالف (کمتر intense)
Rim light  — DirectionalLight از پشت (جدا کردن از background)
Ambient    — بسیار کم برای fill-in
```

### Shadow Configuration

```ts
light.castShadow = true;
light.shadow.mapSize.set(2048, 2048); // resolution
light.shadow.camera.left = -15;        // frustum bounds
light.shadow.bias = -0.0005;           // acne fix
light.shadow.normalBias = 0.02;        // peter-panning fix
```

- **bias** — negative برای acne، positive برای peter-panning
- **normalBias** — offset در جهت normal برای soft shadows

### Mood Lighting

| Mood | Ambient | Key | Fill | Rim |
|---|---|---|---|---|
| Studio | 0.5 | 1.0 white | 0.6 white | 0.3 white |
| Dramatic | 0.15 dark | 2.0 warm | 0.2 cool | 0.8 colored |
| Outdoor | 0.4 sky | 1.5 warm | 0.4 sky | 0.2 sky |

## کد مهم

### Three-point rig

```ts
const key = new THREE.DirectionalLight(0xffffff, 1.5);
key.position.set(5, 10, 7);
key.castShadow = true;
configureShadows(key);
```

### Shadow bounds

```ts
// Auto-calculate from scene bounds
const bounds = shadowBoundsForScene(scene);
light.shadow.camera.left = bounds.left;
// ... etc
```

## اشتباهات رایج

- ❌ shadow.mapSize خیلی کوچک → pixelated shadows.
- ❌ فراموش `mesh.castShadow = true` و `mesh.receiveShadow = true`.
- ❌ shadow camera bounds خیلی بزرگ → low resolution.
- ❌ ambient خیلی بالا → flat، بدون depth.

## Design Notes

- Warm key (orange) + cool fill (blue) = cinematic contrast.
- Rim light رنگی = stylized look.
- Shadows برای grounding — بدون آن objects floating به نظر می‌رسند.

## جمع‌بندی

- Three-point rig = standard برای most scenes.
- Shadow bias tuning برای quality.
- Mood = نسبت intensities و رنگ‌ها.

## جلسهٔ بعد

جلسهٔ ۲۰ — Textures و UVs.

## لینک‌ها

- جلسهٔ ۲۹ — PBR materials (چطور نور با material تعامل می‌کند)
- جلسهٔ ۴۶ — texture atlasing و baking
