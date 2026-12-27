# پروژهٔ جلسهٔ ۳ — Asset Governance Setup

## شرح

برای یک پروژهٔ web-3d فرضی این‌ها را بساز:

1. `.gitignore` کامل برای Vite + Three.js + Blender
2. `assets/.gitkeep` + ساختار پوشه‌ها (models/, textures/, environments/, shaders/)
3. `ASSETS.md` با حداقل ۳ entry نمونه
4. `.gitattributes` برای Git LFS روی `*.glb`, `*.blend`, `*.hdr`
5. `src/asset-scan.ts` که `asset-governance.ts` را import کند و یک scan sample اجرا کند

## خروجی

همهٔ فایل‌ها در `project/solution/` + حداقل ۱ تست جدید برای asset-scan
