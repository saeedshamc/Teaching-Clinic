# جلسهٔ ۲ — اولین پروژهٔ Vite + Three.js

## اهداف یادگیری
- ساخت پروژهٔ Vite + TypeScript از صفر
- نصب Three.js و addons
- ساخت اولین scene: cube چرخان با نور و سایه
- درک ساختار پروژه و hot reload
- نصب Blender (LTS) و استفاده از command line

## پیش‌نیازها
- جلسهٔ ۱ (feature detection)
- Node.js LTS نصب‌شده (`node -v`)

## مدت پیشنهادی
۱.۵ ساعت

## تئوری

### چرا Vite؟

- **Dev server** با hot module replacement (HMR) — ذخیره کنی، بلافاصله ببینی
- **Build** بهینه با Rollup — tree-shaking، minification، code splitting
- **TypeScript** بومی — بدون کانفیگ اضافه
- **ES modules** — import/export استاندارد

### ساختار پروژه

```
my-project/
├── index.html          # entry point
├── package.json        # dependencies
├── vite.config.ts      # (اختیاری) تنظیمات
├── tsconfig.json       # TypeScript config
└── src/
    └── main.ts         # کد Three.js
```

### سه رکن اصلی Three.js

هر scene سه.js این سه‌تا را دارد:

1. **Scene** — ظرف همهٔ objectها (graph)
2. **Camera** — چشم بیننده (چه چیزی و از کجا دیده می‌شود)
3. **Renderer** — موتور رندر (WebGL/WebGPU → pixels)

بعلاوهٔ **Lights** (نور)، **Mesh** (object با geometry + material)، و **Animation Loop** (requestAnimationFrame).

### Addons

`three/addons/` شامل کنترل‌ها و loaderهاست: `OrbitControls`، `GLTFLoader`، `TransformControls` و صدها مورد دیگر.

## walkthrough کد

`src/main.ts` — کامل‌ترین اولین scene:

- **Renderer**: `antialias: true` برای لبه‌های نرم، `setPixelRatio(min(dpr, 2))` برای performance
- **Scene**: `background` تیره برای contrast
- **Camera**: `PerspectiveCamera(45, aspect, 0.1, 100)` — fov 45° استاندارد
- **Lights**: ambient (-fill) + directional key light با shadow + rim light برای depth
- **Ground**: `CircleGeometry` با `receiveShadow`
- **Cube**: `BoxGeometry` + `MeshStandardMaterial` با `castShadow`
- **Controls**: `OrbitControls` با `enableDamping` برای حرکت نرم
- **Loop**: `Clock.getDelta()` برای animation مستقل از frame rate
- **Resize**: listener که aspect ratio و size را update می‌کند

## چیزی که باید روی صفحه ببینی

- یک مکعب آبی-بنفش روی صفحهٔ تیره با چرخش آرام
- سایهٔ نرم زیر مکعب
- drag برای چرخش دور مکعب، scroll برای zoom
- cube کمی «rock» می‌کند (rotation.x با sin)

## «چه چیزی خراب می‌شود»

- **صفحهٔ سفید/سیاه** — canvas append نشده یا camera داخل object است
- **cube دیده نمی‌شود** — camera دور است یا fov/aspect اشتباه
- **سایه نیست** — `castShadow`/`receiveShadow` یا `shadowMap.enabled` فراموش شده
- **controls کار نمی‌کند** — `controls.update()` داخل loop نیست
- **chunk sizes warning** — three.js بزرگ است؛ برای production code splitting لازم است

## Blender

```bash
# نصب Blender LTS از blender.org
blender --version        # چک نصب
blender -b --python-expr "print('hello')"  # headless test
```

در این جلسه فقط نصب و verify کافی است؛ جلسات ۴۹+ عمیق می‌شود.

## بهترین Practices و Checklist

- [ ] `setPixelRatio(Math.min(devicePixelRatio, 2))` همیشه
- [ ] `renderer.setSize` + resize listener
- [ ] `Clock.getDelta()` برای animation (نه fixed value)
- [ ] `controls.update()` در loop
- [ ] Shadow map size متناسب با صحنه (1024 برای تست، 2048+ برای production)
- [ ] `antialias: true` وقتی MSAA لازم است (هزینه دارد)

## خلاصه

اولین scene کامل Three.js: renderer + scene + camera + lights + mesh + controls + animation loop + resize. Vite dev server با HMR و production build آماده.

**جلسهٔ بعدی:** git-workflow-asset-conventions — git و قراردادهای ذخیرهٔ asset
