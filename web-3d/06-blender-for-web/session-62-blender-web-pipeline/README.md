# جلسهٔ ۶۲ — Blender Web Pipeline (پایان ماژول ۰۶)

## اهداف

- Complete asset pipeline: model → UV → material → texture → bake → rig → animate → export → optimize → verify.
- Pipeline templates برای انواع مختلف assets.
- Pipeline validation و automation.
- Headless execution.

## پیش‌نیاز

همهٔ جلسات قبلی ماژول ۰۶

## مدت

۲ ساعت

## ⚠️ Verification Status

Blender نصب نیست — pipeline و code ارائه شده، manual verification لازم.

## تئوری

### Pipeline Stages

| Stage | Tool | Purpose |
|---|---|---|
| Model | Blender | Create/modify geometry |
| UV | Blender | Unwrap for texturing |
| Material | Blender | PBR materials |
| Texture | Blender | Paint/generate textures |
| Bake | Blender | Bake lighting/AO/normal |
| Rig | Blender | Armature + weights |
| Animate | Blender | Keyframes/actions |
| Export | Blender | glTF export |
| Optimize | gltf-transform | Compress/optimize |
| Verify | Custom | Load in Three.js |

### Pipeline Types

- **Web**: Basic pipeline (model → export → optimize → verify)
- **Character**: + rig + animate
- **Environment**: + texture + bake
- **Product**: + texture (no rig/animate)

### Automation

```bash
# Run complete pipeline
./pipeline.sh character

# Or individual stages
blender -b -P scripts/model.py
blender -b -P scripts/uv.py
# ... etc
```

### Validation

```ts
const result = validatePipeline(pipeline);
// Checks:
// - Required stages present (model, export, verify)
// - Correct order (UV before material, export after model)
```

## کد مهم

```ts
// Get pipeline by type
const pipeline = getPipeline("character");

// Validate
const result = validatePipeline(pipeline);

// Generate script
const script = generatePipelineScript(pipeline);
```

## اشتباهات رایج

- ❌ Wrong stage order → broken pipeline.
- ❌ Missing verify → issues discovered late.
- ❌ No optimization → large files.
- ❌ Manual steps → not reproducible.

## Design Notes

- Pipeline = repeatable process.
- Automation = consistent results.
- Validation = catch errors early.
- Different assets need different pipelines.
- Version control scripts = reproducible builds.

## جمع‌بندی

- Pipeline orchestrates all stages.
- Templates for common asset types.
- Validation ensures completeness.
- Automation enables CI/CD.

## جلسهٔ بعد

جلسهٔ ۶۳ — GLSL Fundamentals (شروع ماژول ۰۷ — Shaders).

## لینک‌ها

- جلسهٔ ۵۸ — blender-python-headless
- جلسهٔ ۶۱ — texture-painting-detail
- جلسهٔ ۶۰ — environment-scene-assets
- جلسهٔ ۵۷ — gltf-export-verify
