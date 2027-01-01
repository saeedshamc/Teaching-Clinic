# راه‌حل تمرین‌های جلسهٔ ۶۲

## ۱. Validation

```ts
const result = validatePipeline(WEB_PIPELINE);
console.log(result.valid, result.missing, result.issues);
```

## ۲. Script

```ts
const script = generatePipelineScript(WEB_PIPELINE);
// Outputs bash script with blender commands
```

## ۳. Custom pipeline

```ts
const customPipeline: PipelineStep[] = [
  { stage: "model", tool: "blender", script: "custom.py" },
  { stage: "export", tool: "blender", script: "export.py" },
  { stage: "verify", tool: "custom", script: "verify.mjs" },
];
```

## ۴. Stage order

```python
# Correct order:
# 1. model
# 2. uv
# 3. material
# 4. texture
# 5. bake
# 6. rig
# 7. animate
# 8. export
# 9. optimize
# 10. verify
```

## ۵. CI

```yaml
# .github/workflows/asset-pipeline.yml
name: Asset Pipeline
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: blender -b -P scripts/model.py
      - run: npx gltf-transform optimize model.glb model.opt.glb
      - run: node scripts/verify.mjs model.opt.glb
```

## ۶. Batch

```bash
# Process multiple assets
for asset in assets/*.blend; do
  blender -b -P scripts/pipeline.py -- --input "$asset"
done
```

## ۷. Monitoring

```python
import time
start = time.time()
# ... pipeline steps ...
elapsed = time.time() - start
print(f"Pipeline completed in {elapsed:.2f}s")
```

## ۸. Rollback

```bash
# Keep backups
cp model.glb model.glb.backup
# On failure, restore
cp model.glb.backup model.glb
```
