# جلسهٔ ۷ — GPU و Draw Calls

## اهداف یادگیری
- GPU چطور صحنه را رندر می‌کند
- Draw call چیست و چرا گران است
- Instancing، merging، batching برای کاهش draw calls
- Triangle/vertex budget و memory estimation
- `renderer.info` برای profiling

## پیش‌نیازها
- جلسهٔ ۵ (pipeline) + جلسهٔ ۶ (cameras)

## مدت پیشنهادی
۱.۵ ساعت

## تئوری

### GPU Architecture

GPU با CPU فرق دارد:
- **CPU**: چند core قدرتمند، sequential logic → کنترل، logic، scene graph
- **GPU**: هزاران core ساده → موازی‌سازی pixel/vertex processing

هر frame:
1. CPU صحنه را traverse می‌کند → draw call list می‌سازد
2. هر draw call = یک geometry + یک material + یک transform → یک «job» برای GPU
3. GPU geometry را به screen pixels rasterize می‌کند

### Draw Call

یک draw call = یک بار درخواست render یک object (یا گروهی از triangles با یک material).

```
mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)
// → 1 draw call
```

**چرا گران؟**
- CPU→GPU communication overhead
- State changes (material, texture, shader) بین draw callها
- GPU pipeline flush

### راه‌های کاهش Draw Calls

| روش | وقتی | مثال |
|---|---|---|
| **Instancing** | objectهای یکسان | ۱۰۰۰ درخت با یک geometry |
| **Merging** | objectهای static با material مشترک | معماری، terrain |
| **Batching** | objectهای کوچک مشابه | particleها، UI elements |
| **LOD** | objectهای دور | distance-based detail |
| **Frustum culling** | objectهای خارج از دید | خودکار در Three.js |

### Budgets

| Metric | Mobile | Desktop |
|---|---|---|
| Draw calls | < 100 | < 500 |
| Triangles | < 500K | < 2M |
| Vertices | < 500K | < 2M |
| Texture memory | < 100 MB | < 500 MB |

## walkthrough کد

`src/drawcalls.ts`:
- `analyzeScene()` — شمارش draw calls، triangles، material groups + suggestions
- `suggestOptimization()` — انتخاب استراتژی (instancing/merge/batch)
- `estimateMemory()` — تخمین geometry memory

## «چه چیزی خراب می‌شود»

- **FPS پایین با scene ساده** — احتمالاً draw calls زیاد یا shader سنگین
- **InstancedMesh بدون نیاز** — برای ۵ object overkill است
- **Merging dynamic objects** — objectهایی که move می‌کنند را merge نکن
- **Texture atlas بزرگ** — memory بالا می‌رود

## بهترین Practices و Checklist

- [ ] `renderer.info.render.calls` را در dev ببین
- [ ] برای objectهای تکراری از InstancedMesh استفاده کن
- [ ] static geometryها را merge کن
- [ ] materialها را share کن (نه clone)
- [ ] texture atlas برای materialهای مشابه
- [ ] LOD برای objectهای دور
- [ ] `matrixAutoUpdate = false` برای static objects

## خلاصه

GPU موازی است اما draw call گران. Instancing برای objectهای یکسان، merging برای static، batching برای material مشترک. `renderer.info` برای monitoring.

**جلسهٔ بعدی:** webgl-vs-webgpu-loop — WebGL vs WebGPU و browser loop
