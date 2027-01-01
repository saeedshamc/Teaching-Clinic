# دموی ۸ — glTF Pipeline (Export/Import)

دموی واقعی از جلسات ۴۱–۴۲ (gltf-structure, loading-inspecting) و ۵۷ (gltf-export-verify).

## اجرا

```bash
cd web-3d/demos/model-viewer
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

- **مدل procedural "ربات"**: head، torso، arms، legs، antenna — نام‌گذاری nodeها
- **GLTFExporter**: export به `.glb` binary با download
- **GLTFLoader**: import فایل `.glb`/`.gltf` از disk
- **Round-trip کامل**: export → import بدون هیچ فایل خارجی
- **Inspect بعد از load**: شمارش meshes و triangles (الگوی session-42)
- Shadow mapping، OrbitControls، dispose بعد از export
- `role="log"` + `aria-live` برای accessibility
