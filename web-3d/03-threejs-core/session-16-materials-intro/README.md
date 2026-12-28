# جلسهٔ ۱۶ — Materials: از Basic تا Physical

## اهداف

- Materialهای Three.js را بشناسید و انتخاب درست کنید.
- تفاوت lighting models (Basic، Lambert، Phong، Standard، Physical) را درک کنید.
- `roughness`، `metalness`، `clearcoat` را تنظیم کنید.

## پیش‌نیاز

جلسهٔ ۱۵

## مدت

۱ ساعت

## تئوری

### Material Hierarchy

```
MeshBasicMaterial    — بدون lighting (fast، debug)
MeshLambertMaterial  — diffuse only (cheap)
MeshPhongMaterial    — diffuse + specular (old school)
MeshStandardMaterial — PBR (most common)
MeshPhysicalMaterial — PBR + clearcoat/transmission (realistic)
MeshNormalMaterial   — debug normals
```

### PBR Properties

- **roughness** (0=smooth، 1=rough) — چقدر light scatter می‌شود
- **metalness** (0=dielectric، 1=metal) — reflection behavior
- **clearcoat** — لایهٔ varnish روی سطح (car paint)
- **emissive** — self-illumination (glow)

### When to use what

| نیاز | Material |
|---|---|
| UI/debug | Basic یا Normal |
| Simple diffuse | Lambert |
| Stylized specular | Phong |
| Realistic PBR | Standard |
| Car paint، glass | Physical |

## کد مهم

```ts
new THREE.MeshStandardMaterial({
  color: 0x4488ff,
  roughness: 0.3,   // shiny
  metalness: 0.7,   // metallic
});

new THREE.MeshPhysicalMaterial({
  color: 0xff0000,
  clearcoat: 1.0,   // car paint layer
  clearcoatRoughness: 0.1,
});
```

## اشتباهات رایج

- ❌ استفاده از Phong برای realistic — Standard بهتر است.
- ❌ roughness=0 برای همه‌چیز — همه چیز mirror می‌شود.
- ❌ فراموش کردن `side: THREE.DoubleSide` برای planes.
- ❌ texture بدون color space درست — رنگ‌ها washed out.

## جمع‌بندی

- Standard = default برای PBR.
- Physical برای special effects (clearcoat، transmission).
- Basic/Normal برای debug.

## جلسهٔ بعد

جلسهٔ ۱۷ — Meshes، Groups و Scene Graph.

## لینک‌ها

- جلسهٔ ۲۹ — PBR deep dive (فاز ۳)
- جلسهٔ ۳۱ — reflections و clearcoat
