# جلسهٔ ۴۵ — gltf-transform و gltfpack

## اهداف

- gltf-transform CLI برای asset optimization.
- gltfpack برای aggressive compression.
- Optimization pipeline برای web.
- Trade-offs بین quality و size.

## پیش‌نیاز

جلسهٔ ۴۳ (draco-meshopt), جلسهٔ ۴۴ (ktx2)

## مدت

۱٫۵ ساعت

## تئوری

### gltf-transform

Node.js library + CLI برای glTF optimization:

```bash
npm install -g @gltf-transform/cli
```

| Command | Purpose |
|---|---|
| `inspect` | Analyze model |
| `optimize` | All-in-one |
| `prune` | Remove unused |
| `dedup` | Remove duplicates |
| `resize` | Texture resizing |
| `webp` | WebP conversion |
| `quantize` | Vertex quantization |
| `draco` | Draco compression |
| `meshopt` | Meshopt compression |

### gltfpack

C++ tool از meshoptimizer — more aggressive:

```bash
gltfpack -i input.glb -o output.glb -cc -tc -si 0.5
```

| Flag | Effect |
|---|---|
| `-cc` | Draco compression |
| `-tc` | KTX2 texture compression |
| `-si 0.5` | Simplify to 50% |
| `-kn` | Keep node names |
| `-noq` | No quantization |

### Recommended Pipeline

```bash
# 1. Inspect
gltf-transform inspect model.glb

# 2. Prune unused
gltf-transform prune model.glb pruned.glb

# 3. Resize textures
gltf-transform resize --width 1024 --height 1024 pruned.glb resized.glb

# 4. WebP textures
gltf-transform webp resized.glb webp.glb

# 5. Quantize
gltf-transform quantize webp.glb quantized.glb

# 6. Compress geometry
gltf-transform draco quantized.glb final.glb
```

## کد مهم

```ts
// Check if optimization needed
const result = needsOptimization({
  fileSize: 10 * 1024 * 1024,
  vertices: 100000,
  textures: 5,
  animations: 2,
});
// → needed: true, priority: "high"
```

## اشتباهات رایج

- ❌ Optimization بدون visual check → quality loss.
- ❌ Draco + quantize overkill → double compression artifacts.
- ❌ WebP بدون fallback → old browser issues.
- ❌ gltfpack flags را بدون documentation assume نکنید.

## Design Notes

- gltf-transform برای fine-grained control.
- gltfpack برای quick aggressive optimization.
- همیشه inspect قبل و بعد — verify quality.
- Pipeline در CI/CD automate کنید.

## جمع‌بندی

- gltf-transform = flexible, step-by-step.
- gltfpack = fast, aggressive.
- Pipeline: inspect → prune → resize → webp → quantize → compress.

## جلسهٔ بعد

جلسهٔ ۴۶ — Texture sizing، atlasing و baking.

## لینک‌ها

- جلسهٔ ۴۳ — draco-meshopt
- جلسهٔ ۴۴ — ktx2-textures
- جلسهٔ ۴۶ — textures/baking
