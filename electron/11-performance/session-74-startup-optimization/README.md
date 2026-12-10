# جلسه ۷۴ — بهینه‌سازی زمان راه‌اندازی (Startup Time)

## اهداف یادگیری
- اندازه‌گیری startup time
- تکنیک‌های کاهش زمان تا first paint
- lazy loading windows و modules
- `app.whenReady` vs `ready-to-show`
- cache و warm-up strategies
- benchmark و مقایسه

## پیش‌نیازها
- جلسه ۱۲: چرخه‌ی عمر app
- آشنایی با performance basics

## مدت زمان پیشنهادی
۵۰ دقیقه

## اندازه‌گیری

```js
// main.js — startup timing
const startTime = Date.now();

app.whenReady().then(() => {
  const tReady = Date.now() - startTime;
  console.log(`[startup] app ready: ${tReady}ms`);

  win = new BrowserWindow({...});
  win.loadFile("index.html");

  win.webContents.once("did-finish-load", () => {
    const tLoad = Date.now() - startTime;
    console.log(`[startup] page loaded: ${tLoad}ms`);
  });

  win.once("ready-to-show", () => {
    const tShow = Date.now() - startTime;
    console.log(`[startup] window shown: ${tShow}ms`);
    win.show();
  });
});
```

## تکنیک‌های بهینه‌سازی

### ۱. `show: false` + `ready-to-show`

```js
const win = new BrowserWindow({
  show: false, // پنهان تا ready شود
  // ...
});
win.once("ready-to-show", () => win.show());
```

### ۲. Lazy load modules

```js
// بد: همه را upfront require کنید
const store = require("electron-store");
const db = require("better-sqlite3");
const sharp = require("sharp");

// خوب: lazy load
function getStore() {
  if (!_store) _store = require("electron-store");
  return _store;
}
```

### ۳. Deferred initialization

```js
app.whenReady().then(() => {
  createWindow(); // اول window — کاربر چیزی می‌بیند

  // کارهای سنگین را بعداً انجام دهید
  setImmediate(() => {
    initDatabase();
    initTray();
    initUpdater();
  });
});
```

### ۴. Splash screen

```js
const splash = new BrowserWindow({
  width: 400, height: 200,
  frame: false,
  alwaysOnTop: true,
  webPreferences: { nodeIntegration: false },
});
splash.loadFile("splash.html");

// بعداً:
splash.close();
mainWin.show();
```

### ۵. Cache renderer assets

```js
// session cache
session.defaultSession.clearCache(); // در dev
// در production: assets را در asar بگذارید تا fast disk read شود
```

### ۶. `app.disableHardwareAcceleration()`

فقط اگر GPU problem دارید — معمولاً hardware acceleration را روشن نگه دارید.

## کد جلسه
`src/` — اپی با:
- startup timing logs
- lazy loading برای heavy modules
- deferred init
- `show: false` + `ready-to-show`
- benchmark script

```bash
cd src && npm start
# در terminal: [startup] logs را ببینید
```

## نکات
- بزرگ‌ترین factor: اندازهٔ JS bundle در renderer
- `require` در main synchronous است — lazy load کنید
- `nativeImage` و icon loading را defer کنید
- در packaged app، asar integrity validation زمان می‌برد — فیدیس!

## خطاهای رایج
- `require` سنگین در top-level → startup کند
- `loadURL` با remote URL → network latency در startup
- همهٔ windows را upfront بسازید → memory + startup time
- `app.whenReady` را برای کارهای غیرضروری block کنید

## جمع‌بندی
- اندازه‌گیری اول، بهینه‌سازی بعد
- Lazy load heavy modules
- Deferred init برای non-critical tasks
- `ready-to-show` برای perceived performance
- جلسه بعد: Memory Profiling
