# جلسهٔ ۳ — Git Workflow و قراردادهای Asset

## اهداف یادگیری
- تنظیم git برای پروژه‌های web و asset
- `.gitignore` درست برای Vite/Three.js/Blender
- قوانین naming، size budget و licensing برای assetها
- استفاده از Git LFS برای فایل‌های بزرگ
- ساختار `ASSETS.md` برای ثبت source و license

## پیش‌نیازها
- جلسهٔ ۲ (اولین پروژه)
- git نصب‌شده

## مدت پیشنهادی
۱ ساعت

## تئوری

### چرا asset governance مهم است؟

پروژه‌های ۳بعدی با پروژه‌های عادی فرق دارند:
- فایل‌های binary بزرگ (glb, ktx2, hdr, blend)
- Licenseهای مختلف (CC0, CC-BY, proprietary)
- نیاز به attribution دقیق
- Git برای binaryها ضعیف است → Git LFS

### .gitignore برای web 3D

```gitignore
node_modules/
dist/
build/
*.log
.env
.env.*
!.env.example

# Blender
*.blend1
*.blend2

# 3D assets cache
.cache/
blender-thumbnail/

# OS
.DS_Store
Thumbs.db
```

### Asset naming convention

```
models/product/chair-lounge.glb
textures/pbr/fabric-weave-albedo.ktx2
environments/showroom.hdr
shaders/water.glsl
```

- **lowercase kebab-case** — سازگار با همهٔ سیستم‌ها
- **category/type/name** — models/, textures/, environments/, shaders/
- **descriptive suffix** — -albedo, -normal, -roughness

### Size budgets

| نوع asset | حدی | حد max |
|---|---|---|
| GLB model | < 500 KB | 5 MB |
| KTX2 texture | < 200 KB | 1 MB |
| HDR environment | < 1 MB | 5 MB |
| Audio | < 500 KB | 2 MB |

### Licensing

- **CC0** — آزاد، بدون attribution (ideal)
- **CC-BY** — نیاز به attribution در ASSETS.md
- **CC-BY-SA** — + share-alike
- **procedural/own** — ساختهٔ خودمان یا generated
- هرگز: copyright بدون license، trademarked content

### Git LFS

برای فایل‌های >۵MB یا binaryهای پرتکرار:

```bash
git lfs install
git lfs track "*.glb" "*.blend" "*.hdr" "*.exr"
git add .gitattributes
git commit -m "chore: track large assets with git lfs"
```

## walkthrough کد

`src/asset-governance.ts` — ابزارهای governance:
- `validateAssetFile()` — extension، size، naming check
- `validateLicenses()` — license و attribution check
- `generateAssetsMd()` — تولید جدول ASSETS.md
- `shouldIgnore()` — بررسی ignore patterns

## ASSETS.md template

```markdown
# Assets — Licenses & Sources

| File | License | Author | Source | Size |
|------|---------|--------|--------|------|
| models/chair.glb | CC0 | Jane Doe | poly.pizza/xyz | 450 KB |
| textures/fabric.ktx2 | procedural | us | generated | 120 KB |
```

## «چه چیزی خراب می‌شود»

- `node_modules/` کامیت می‌شود → repo باد می‌کند
- asset بدون license → legal risk
- filename با space/uppercase → cross-platform bugs
- فایل 50MB در git → clone کند
- `.blend1` backup files → clutter

## بهترین Practices و Checklist

- [ ] `.gitignore` کامل برای web + Blender
- [ ] همهٔ assetها در `assets/` با ساختار category
- [ ] `ASSETS.md` به‌روز برای هر asset خارجی
- [ ] فقط CC0 یا properly licensed
- [ ] فایل‌های >۵MB در Git LFS
- [ ] texture names با suffix (-albedo, -normal)
- [ ] هیچ asset بدون license در repo نیست

## خلاصه

قراردادهای asset governance: naming kebab-case، size budgets، license tracking در ASSETS.md، Git LFS برای فایل‌های بزرگ، و .gitignore کامل.

**جلسهٔ بعدی:** شروع فاز ۱ — coordinate-systems-vectors (پایان setup)
