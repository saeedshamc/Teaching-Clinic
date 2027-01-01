# دموی ۱۱ — Environment Lighting (IBL)

دموی واقعی از جلسات ۳۰–۳۱ (environment-maps-hdri, reflections): image-based lighting بدون فایل HDR.

## اجرا

```bash
cd web-3d/demos/env-lighting
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

- **`RoomEnvironment`** — محیط استودیویی procedural از `three/addons`
- **`PMREMGenerator.fromScene`** → `scene.environment` — IBL map
- `scene.environmentIntensity` — کنترل شدت env lighting
- ۵ متریال PBR: chrome، gold، ruby، emerald، carbon — با `MeshPhysicalMaterial` + clearcoat
- اسلایدر roughness که روی همه اعمال می‌شود — دیدن تفاوت microfacet
- Auto-rotate OrbitControls — بازتاب‌ها روی سطح می‌لغزند
- ACES tone mapping
