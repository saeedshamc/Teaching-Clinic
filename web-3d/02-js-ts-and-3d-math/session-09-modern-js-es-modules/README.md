# جلسهٔ ۹ — JavaScript مدرن برای کارهای ۳بعدی

## اهداف یادگیری

- ES Modules و import/export مدرن را برای پروژه‌های ۳بعدی به‌کار ببرید.
- Dynamic import برای lazy-loading assetهای سنگین (مدل، HDRI) را پیاده کنید.
- الگوهای async: retry با exponential backoff، parallel loading، sequential loading را بشناسید.
- نحوهٔ کار Vite با ES modules و TypeScript را درک کنید.

## پیش‌نیازها

- جلسهٔ ۲ — اولین پروژه Vite+TS
- جلسهٔ ۳ — git workflow

## مدت پیشنهادی

۱ ساعت

## تئوری

### چرا ES Modules برای ۳D؟

- **Tree-shaking:** فقط کد استفاده‌شده bundle می‌شود — Three.js حجیم است.
- **Lazy loading:** مدل‌های بزرگ را فقط وقتی لازم‌اند download کنید.
- **Type safety:** TypeScript برای vectorها و scene graph.

### Dynamic Import — الگوی اصلی

```ts
// به‌جای import ثابت در ابتدای فایل:
const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
```

این کد را به chunk جداگانه می‌فرستد که فقط وقتی صدا زده شود دانلود می‌شود.

### الگوهای loading

| الگو | 언제 | مثال |
|---|---|---|
| Parallel (`Promise.allSettled`) | assetهای مستقل | textures + models همزمان |
| Sequential | وابستگی ترتیبی | HDR باید قبل از env map لود شود |
| Retry + backoff | شبکه ناپایدار | CDN timeout |
| Preload | assetهای critical | `<link rel="preload">` |

### Vite و ES Modules

Vite در dev از native ESM مرورگر استفاده می‌کند (سریع، بدون bundle). در build، Rollup همه را در یک یا چند chunk بهینه می‌کند. TypeScript بدون مرحلهٔ جدا transpile می‌شود (esbuild).

## کد مهم

### importWithRetry — retry با exponential backoff

```ts
const delay = baseDelay * Math.pow(2, attempt); // 500ms → 1s → 2s
```

اولین retry سریع، دومی کندتر — به سرور فرصت recovery می‌دهد بدون اینکه کاربر زیاد منتظر بماند.

### AssetLoader — progress tracking

```ts
const loader = new AssetLoader({
  model: () => import("./model.glb"),
  texture: () => import("./tex.png"),
});
const { data, errors } = await loader.loadAll();
// data.model, data.texture — هر کدام که fail شده در errors
```

هر loader مستقل fail می‌شود ولی بقیه ادامه می‌دهند — یک texture خراب کل scene را نمی‌کشد.

### loadSequential — ترتیب مهم

```ts
await loadSequential([
  { name: "hdr", load: () => loadHDRI("env.hdr") },
  { name: "env", load: () => setupEnvironmentMap(hdr) }, // به hdr نیاز دارد
]);
```

اگر مرحلهٔ اول fail شود، مرحلهٔ دوم اجرا نمی‌شود — از state ناسازگار جلوگیری می‌کند.

## اشتباهات رایج

- ❌ import ثابت برای همه‌چیز — bundle اولیه سنگین می‌شود.
- ❌ `Promise.all` به‌جای `allSettled` — یک reject کل batch را می‌کشد.
- ❌ retry بدون backoff — server را با درخواست‌های rapid flood می‌کنید.
- ❌ فراموش کردن error handling در dynamic import — unhandled promise rejection.

## نکات Debug

- در DevTools → Network → فیلتر `JS`، chunkهای dynamic import را ببینید.
- Vite `?url` suffix برای import مستقیم فایل: `import url from "./model.glb?url"`.
- `import.meta.env.DEV` برای conditional loading در dev vs prod.

## Design Notes

برای سایت‌های ۳بعدی، loading experience مهم‌تر از خود ۳بعدی است. کاربر ۳ ثانیه صبر می‌کند — dynamic import و preloader را از جلسهٔ اول جدی بگیرید.

## جمع‌بندی

- Dynamic import = lazy loading برای chunkهای سنگین.
- `allSettled` برای parallel، sequential برای وابستگی‌ها.
- Retry با exponential backoff برای network resilience.

## جلسهٔ بعد

جلسهٔ ۱۰ — Vector math، coordinate spaces و transformها.

## لینک‌های مرتبط

- جلسهٔ ۲ — Vite + TypeScript setup
- جلسهٔ ۸ — render loop
- جلسهٔ ۲۴ — loaders (فاز ۲)
