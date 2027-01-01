# جلسهٔ ۱۲۷ — Adaptive Quality

## اهداف

- Dynamic resolution scaling.
- Quality tier management (low/medium/high/ultra).
- Auto-detection از device capabilities.
- Smooth transitions بدون flicker.

## پیش‌نیاز

جلسهٔ ۱۲۶ (gpu-profiling)

## مدت

۱ ساعت

## تئوری

### چرا Adaptive Quality؟

یک صحنهٔ 3D روی desktop عالی اجرا می‌شود ولی روی mobile قوی نمی‌شود. Adaptive quality = تنظیم خودکار کیفیت بر اساس frame time.

### دو Approach

| Approach | چه چیزی تغییر می‌کند | Latency |
|---|---|---|
| **Dynamic Resolution** | Pixel ratio | فوری |
| **Quality Tier** | Shadows, textures, post-processing | کندتر (نیاز به recompile) |

### Dynamic Resolution

```
frameTime > target → pixelRatio -= 5%
frameTime < target → pixelRatio += 5%
```

Smooth transition با exponential moving average.

### Quality Tiers

| Tier | Pixel Ratio | Shadows | Post | Lights |
|---|---|---|---|---|
| Low | 0.5 | 512 | ✗ | 2 |
| Medium | 0.75 | 1024 | ✗ | 4 |
| High | 1.0 | 2048 | ✓ | 6 |
| Ultra | 2.0 | 4096 | ✓ | 8 |

### Hysteresis برای Quality

بدون hysteresis: tier مدام بالا/پایین می‌پرد. نیاز به sustained performance برای تغییر.

## کد مهم

```ts
// Dynamic resolution
const dr = new DynamicResolution(0.5, 2.0, 60);
renderer.setPixelRatio(dr.update(frameTime));

// Quality manager
const qm = new QualityManager(60, 120, 30); // upgrade after 120 good, downgrade after 30 bad
const tier = qm.update(frameTime);
const settings = getTierSettings(tier);
renderer.setPixelRatio(settings.pixelRatio);
renderer.shadowMap.enabled = settings.shadowMapSize > 0;
```

## اشتباهات رایج

- ❌ Sudden quality change → visible pop.
- ❌ فقط resolution → GPU bound روی triangles.
- ❌ Ignore device detection → mobile روی high شروع می‌کند.
- ❌ No hysteresis → oscillation.
- ❌ Quality change بدون shader recompile → artifacts.

## Design Notes

- Dynamic resolution = first line of defense.
- Quality tier = when resolution not enough.
- Smooth > instant.
- Detect early → avoid jank.
- Measure continuously.

## جمع‌بندی

- Dynamic resolution = pixel ratio scaling.
- Quality tier = feature reduction.
- Hysteresis = prevent oscillation.
- Auto-detect = starting point.
- Smooth transitions = UX.

## جلسهٔ بعد

جلسهٔ ۱۲۸ — Leaks & Lazy Loading (آخر ماژول ۱۴).

## لینک‌ها

- جلسهٔ ۱۲۶ — gpu-profiling
- جلسهٔ ۱۲۸ — leaks-lazy-on-demand
- جلسهٔ ۱۲۷ — این جلسه
