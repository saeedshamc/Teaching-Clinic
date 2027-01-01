# جلسهٔ ۱۱۲ — Three.js Legacy Migration

## اهداف

- شناسایی APIهای deprecated/removed در Three.js.
- Migration rules و auto-fix.
- تولید migration guide.
- درک تغییرات r152 تا r172.

## پیش‌نیاز

جلسهٔ ۱۱۰ (stable-vs-experimental)، جلسهٔ ۱۰۷ (three-webgpurenderer)

## مدت

۱ ساعت

## تئوری

### چرا Migration مهم است؟

Three.js به‌سرعت تغییر می‌کند — هر ۴-۶ هفته یک release. خیلی از APIها rename یا remove می‌شوند:

| Version | Change | Severity |
|---|---|---|
| r113 | `THREE.Math.*` → `THREE.MathUtils.*` | deprecated |
| r125 | `Geometry` → `BufferGeometry` | breaking |
| r152 | `sRGBEncoding` → `outputColorSpace` | breaking |
| r154 | `Geometry` classes removed | breaking |
| r155 | Physical light units | warning |
| r163 | TSL introduced | feature |
| r170 | WebGPURenderer stable | feature |
| r172 | WebGLRenderer legacy | deprecated |

### Migration Rules

هر rule شامل:
- `pattern`: regex برای detection
- `deprecated`: نام API قدیمی
- `replacement`: جایگزین مدرن
- `severity`: breaking/deprecated/warning
- `notes`: توضیح

### Auto-Fix vs Manual

**Auto-fix (safe)**:
- `THREE.Math.degToRad` → `THREE.MathUtils.degToRad`
- `renderer.outputEncoding` → `renderer.outputColorSpace`

**Manual (نیاز به refactor)**:
- `ShaderMaterial` → `NodeMaterial` + TSL
- `onBeforeCompile` → TSL nodes
- `WebGLRenderer` → `WebGPURenderer`

### Migration Workflow

```
1. Scan codebase → find issues
2. Categorize by severity
3. Auto-fix safe replacements
4. Manual refactor for breaking changes
5. Test on target Three.js version
6. Update dependencies
```

## کد مهم

```ts
// Scan a file
const report = scanForLegacy(sourceCode, 'src/scene.ts');
console.log(report.summary); // { total: 5, breaking: 2, deprecated: 2, warning: 1 }

// Auto-fix safe issues
const { code, fixes } = autoFix(sourceCode);

// Generate guide
const guide = generateMigrationGuide(report);
```

## اشتباهات رایج

- ❌ upgrade Three.js بدون scan → breaking changes ناگهانی.
- ❌ فرض همه چیز compatible → minor versions هم breaking دارند.
- ❌ نادیده گرفتن deprecated warnings → بعداً breaking می‌شوند.
- ❌ auto-fix روی unsafe patterns → logic errors.
- ❌ فراموش کردن `three/webgpu` import → WebGPURenderer پیدا نمی‌شود.

## Design Notes

- Migration = gradual، نه big bang.
- Scan first → know what you're dealing with.
- Auto-fix safe → manual for complex.
- Test after each step → catch regressions early.

## جمع‌بندی

- Three.js = fast-moving target.
- Migration rules = systematic approach.
- Auto-fix = safe replacements only.
- Breaking changes = r152, r154, r155.
- WebGPURenderer = future, WebGLRenderer = legacy.

## جلسهٔ بعد

جلسهٔ ۱۱۳ — Babylon.js & PlayCanvas.

## لینک‌ها

- جلسهٔ ۱۱۰ — stable-vs-experimental
- جلسهٔ ۱۰۷ — three-webgpurenderer
- جلسهٔ ۱۱۱ — raw-webgl2
