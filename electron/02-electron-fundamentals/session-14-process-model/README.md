# جلسه ۱۴ — Process Model

## اهداف یادگیری
- چهار نوع پروسه در Electron
- Main Process و Renderer Process
- UtilityProcess برای کارهای سنگین
- GPU Process و sandboxing
- `process.type` و `process.pid`
- کرش یک پروسه چه اتفاقی می‌افتد

## پیش‌نیازها
- جلسه ۱۳: ساختار پروژه

## مدت زمان پیشنهادی
۶۰ دقیقه

## چهار نوع پروسه

```
┌──────────────────────────────────────────────────────┐
│                   Electron App                        │
├──────────────┬──────────────┬──────────┬─────────────┤
│ Main Process │ Renderer 1   │ Renderer │ GPU Process │
│ (Node.js)    │ (Chromium)   │ 2        │ (Chromium)  │
│              │              │          │             │
│ - app.js     │ - index.html │ - win2   │ - Graphics  │
│ - Node APIs  │ - DOM        │          │             │
│ - IPC        │ - Web APIs   │          │             │
└──────────────┴──────────────┴──────────┴─────────────┘
         │              │            │
         └────── IPC ───┴────────────┘
```

| پروسه | نقش | Environment |
|---|---|---|
| **Main** | هماهنگی، ساخت پنجره، دسترسی به OS | Node.js کامل |
| **Renderer** | UI — HTML/CSS/JS | Chromium (بدون Node.js) |
| **Utility** | کارهای سنگین (ffmpeg، encoder) | Node.js محدود |
| **GPU** | رندر گرافیکی | Chromium internal |

## process.type

```js
// در هر پروسه
console.log(process.type);
// "browser" = Main Process
// "renderer" = Renderer Process
// "utility" = UtilityProcess
// "gpu" = GPU Process
```

## process.pid

```js
// هر پروسه PID جدا دارد
console.log(`PID: ${process.pid}, Type: ${process.type}`);
```

## Crash Handling

```js
// Main Process
app.on("render-process-gone", (event, webContents, details) => {
  console.log("Renderer crashed:", details.reason);
  // reload یا ساخت مجدد پنجره
  if (details.reason === "crashed") {
    webContents.reload();
  }
});

app.on("child-process-gone", (event, details) => {
  console.log("Child process gone:", details);
});
```

## UtilityProcess — کارهای سنگین

برای کارهایی که نباید Main را block کنند (video encoding، large file processing):

```js
const { utilityProcess } = require("electron");

// utility.js — فایل جداگانه
const { parentPort } = require("worker_threads");

parentPort.on("message", (event) => {
  const { data } = event;
  // پردازش سنگین
  const result = heavyComputation(data);
  parentPort.postMessage({ result });
});

// main.js
const child = utilityProcess.fork(path.join(__dirname, "utility.js"));

child.on("message", (result) => {
  console.log("Utility result:", result);
});

child.postMessage({ data: largeDataSet });
```

## GPU Process

GPU Process به‌صورت خودکار مدیریت می‌شود. می‌توانید آن را disable کنید:

```js
app.disableHardwareAcceleration(); // برای GPUهای مشکل‌دار
app.commandLine.appendSwitch("disable-gpu");
```

## کد جلسه

`src/main.js` — process info + crash handling
`src/preload.js` — expose process type
`src/utility.js` — utility process example
`src/index.html` — نمایش process info

```bash
cd src
npm install
npm start
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `process is not defined` | در Renderer بدون nodeIntegration | از preload استفاده کنید |
| Renderer crash | JS error یا memory | `render-process-gone` را handle کنید |
| Utility process hang | infinite loop | timeout یا cancel mechanism |

## جمع‌بندی

- ۴ نوع پروسه: Main، Renderer، Utility، GPU
- `process.type` برای تشخیص نوع پروسه
- `render-process-gone` برای crash recovery
- UtilityProcess برای کارهای سنگین
- GPU Process خودکار است
- جلسه بعد: webContents و navigation
