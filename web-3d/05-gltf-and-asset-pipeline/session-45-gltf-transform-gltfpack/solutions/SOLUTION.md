# راه‌حل تمرین‌های جلسهٔ ۴۵

## ۱. Inspect

```bash
gltf-transform inspect model.glb
# Shows: vertices, textures, animations, file size
```

## ۲. Optimize

```bash
gltf-transform optimize model.glb optimized.glb
# Check size: ls -lh model.glb optimized.glb
```

## ۳. Step-by-step

```bash
gltf-transform prune model.glb step1.glb
gltf-transform resize --width 1024 step1.glb step2.glb
gltf-transform webp step2.glb step3.glb
gltf-transform quantize step3.glb step4.glb
gltf-transform draco step4.glb final.glb
```

## ۴. gltfpack

```bash
gltfpack -i model.glb -o out1.glb -cc
gltfpack -i model.glb -o out2.glb -cc -si 0.5
gltfpack -i model.glb -o out3.glb -cc -tc
```

## ۵. Custom pipeline

```ts
const steps = needsOptimization(stats).steps;
for (const step of steps) {
  runCommand(`gltf-transform ${step} input.glb output.glb`);
}
```

## ۶. CI

```yaml
- name: Optimize models
  run: |
    for f in models/*.glb; do
      gltf-transform optimize "$f" "optimized/$(basename $f)"
    done
```

## ۷. Quality check

```ts
// Compare before/after renders
// Use screenshot diff or SSIM
```

## ۸. Batch

```bash
find models/ -name "*.glb" -exec gltf-transform optimize {} optimized/ \;
```
