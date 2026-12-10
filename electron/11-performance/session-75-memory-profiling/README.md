# جلسه ۷۵ — Memory Profiling و بهینه‌سازی حافظه

## اهداف یادگیری
- `process.memoryUsage()` و `webContents` metrics
- Chrome DevTools Memory Profiler
- `app.getAppMetrics()` برای per-process memory
- تشخیص memory leaks در Electron
- `--js-flags=--expose-gc` برای GC testing
- best practices برای memory management

## پیش‌نیازها
- جلسه ۷۴: Startup optimization

## مدت زمان پیشنهادی
۵۰ دقیقه

## اندازه‌گیری Memory

### Main Process

```js
const usage = process.memoryUsage();
console.log({
  rss: `${(usage.rss / 1048576).toFixed(1)} MB`,        // resident set size
  heapTotal: `${(usage.heapTotal / 1048576).toFixed(1)} MB`,
  heapUsed: `${(usage.heapUsed / 1048576).toFixed(1)} MB`,
  external: `${(usage.external / 1048576).toFixed(1)} MB`,
});
```

### Per-Process (همهٔ پروسه‌ها)

```js
const metrics = app.getAppMetrics();
for (const m of metrics) {
  console.log(`${m.type} pid=${m.pid} mem=${(m.memory.workingSetSize/1024).toFixed(0)}MB`);
}
```

### Renderer

```js
// در renderer
console.log(performance.memory); // Chrome-only: usedJSHeapSize, totalJSHeapSize
```

## Memory Leak Detection

### روش ۱: DevTools Memory Profiler

1. `Ctrl+Shift+I` → Memory tab
2. Take heap snapshot
3. Perform action
4. Take another snapshot
5. Compare — دنبال objects با count بالاتر

### روش ۲: `--expose-gc`

```bash
electron . --js-flags="--expose-gc"
```

```js
// در main
setInterval(() => {
  global.gc(); // force GC
  const usage = process.memoryUsage();
  console.log(`heapUsed: ${(usage.heapUsed/1048576).toFixed(1)}MB`);
}, 5000);
```

اگر `heapUsed` مدام رشد کند → leak.

### روش ۳: `webContents` metrics

```js
win.webContents.on("did-finish-load", () => {
  setInterval(async () => {
    const metrics = await win.webContents.executeJavaScript(`
      JSON.stringify({
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit
      })
    `);
    console.log("Renderer memory:", metrics);
  }, 10000);
});
```

## شایع‌ترین Memory Leaks در Electron

| علت | راه‌حل |
|---|---|
| Event listeners بدون remove | `removeListener` در cleanup |
| Timers بدون clear | `clearInterval`/`clearTimeout` |
|Closures که DOM refs نگه می‌دارند | null کردن refs |
| `ipcRenderer.on` بدون off | `removeListener` |
| Large buffers بدون release | stream با highWaterMark |
| `webContents` بدون destroy | `win.destroy()` در close |

## کد جلسه
`src/` — اپی با:
- memory monitoring dashboard
- چند demo leak برای تست
- GC trigger button
- per-process metrics

## نکات
- `performance.memory` فقط در Chrome/Chromium کار می‌کند
- `process.memoryUsage()` در main دقیق است
- Worker threads memory جدا حساب می‌شود
- `app.getAppMetrics()` بهترین منبع برای per-process view

## خطاهای رایج
- `performance.memory` در Node context نیست → فقط renderer
- `global.gc` بدون `--expose-gc` → undefined
- metric `workingSetSize` در KB است نه MB — تقسیم بر ۱۰۲۴
- memory leak در renderer ≠ memory leak در main — جدا profile کنید

## جمع‌بندی
- `app.getAppMetrics()` برای overview
- DevTools heap snapshots برای detail
- `--expose-gc` برای leak detection
- Session بعد: Renderer Bundle Optimization
