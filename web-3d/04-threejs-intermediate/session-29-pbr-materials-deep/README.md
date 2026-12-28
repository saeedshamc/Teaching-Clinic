# جلسهٔ ۲۹ — PBR Materials Deep Dive

## اهداف

- `MeshPhysicalMaterial` را عمیق بشناسید (clearcoat، sheen، transmission).
- PBR parameters را برای realistic materials تنظیم کنید.
- Environment maps و IBL را درک کنید.
- Material presets برای common surfaces بسازید.

## پیش‌نیاز

جلسهٔ ۱۶، ۲۱

## مدت

۲ ساعت

## تئوری

### PBR Workflow

```
Base Color × Lighting + Specular + Roughness + Metalness
```

هر material با این پارامترها تعریف می‌شود — نه با hacks.

### Key Parameters

| Param | Range | Effect |
|---|---|---|
| `metalness` | 0-1 | dielectric vs conductor |
| `roughness` | 0-1 | microfacet spread |
| `clearcoat` | 0-1 | extra glossy layer |
| `sheen` | 0-1 | fabric fuzz highlight |
| `transmission` | 0-1 | light through object |
| `ior` | 1.0-2.4 | index of refraction |
| `thickness` | 0+ | volume for transmission |
| `envMapIntensity` | 0+ | reflection strength |

### Environment Maps (IBL)

بدون env map، PBR materials flat به نظر می‌رسند. `scene.environment` برای image-based lighting:

```ts
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(envScene).texture;
```

یا از HDR file:

```ts
new RGBELoader().load("env.hdr", (tex) => {
  tex.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = tex;
});
```

### Common Material Recipes

| Surface | metalness | roughness | extra |
|---|---|---|---|
| Plastic | 0 | 0.4 | — |
| Metal | 1 | 0.2 | — |
| Chrome | 1 | 0.05 | — |
| Gold | 1 | 0.2 | color=gold |
| Glass | 0 | 0.05 | transmission=1, ior=1.5 |
| Car paint | 0.3 | 0.3 | clearcoat=1 |
| Velvet | 0 | 0.9 | sheen=1, sheenColor |
| Ceramic | 0 | 0.15 | clearcoat=0.5 |

## کد مهم

```ts
const mat = new THREE.MeshPhysicalMaterial({
  color: 0xcc0000,
  metalness: 0.3,
  roughness: 0.3,
  clearcoat: 1.0,           // car paint layer
  clearcoatRoughness: 0.1,
});

// Glass
const glass = new THREE.MeshPhysicalMaterial({
  transmission: 1.0,
  thickness: 0.5,
  roughness: 0.05,
  ior: 1.5,
  color: 0xffffff,
});
```

## اشتباهات رایج

- ❌ metalness=1 بدون env map → black object.
- ❌ roughness=0 برای most things → unrealistic mirror.
- ❌ فراموش `envMapIntensity` — default 1 ممکن است خیلی قوی باشد.
- ❌ transmission بدون thickness → glass looks flat.

## Design Notes

- PBR = physically accurate — realistic به نظر می‌رسد ولی "boring" بدون good lighting.
- Env map quality determines reflection quality.
- Clearcoat برای premium feel (car paint، lacquer).

## جمع‌بندی

- MeshPhysicalMaterial = full PBR feature set.
- Env map essential برای metals و glossy surfaces.
- Presets برای consistency در project.

## جلسهٔ بعد

جلسهٔ ۳۰ — Environment Maps و HDRI Lighting.

## لینک‌ها

- جلسهٔ ۱۶ — materials intro
- جلسهٔ ۳۰ — HDRI و env maps
- جلسهٔ ۴۶ — baking (lightmaps به‌جای real-time)
