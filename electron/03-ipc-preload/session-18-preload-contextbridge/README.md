# جلسه ۱۸ — Preload و contextBridge

## اهداف یادبری
- preload script چیست و کجا اجرا می‌شود
- چرا preload قبل از renderer اجرا می‌شود
- `contextBridge.exposeInMainWorld`
- محدود کردن API سطح در renderer
- sandbox mode در preload

## پیش‌نیازها
- جلسه ۱۷: مرور مبانی

## مدت زمان پیشنهادی
۵۰ دقیقه

## preload چیست؟

فایل JS که **قبل از** renderer اجرا می‌شود و در محیطی بین main و renderer قرار دارد. تنها راه امن برای دادن قابلیت به renderer بدون `nodeIntegration`.

```js
// webPreferences
webPreferences: {
  preload: path.join(__dirname, "preload.js"),
  contextIsolation: true,   // renderer و preload world جدا
  nodeIntegration: false,   // Node در renderer خاموش
  sandbox: true,            // preload محدود به ipcRenderer/contexts
}
```

## contextBridge

```js
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("myAPI", {
  // فقط متدهایی که اینجا expose می‌شوند در renderer قابل دسترس‌اند
  greet: (name) => ipcRenderer.invoke("greet", name),
  onEvent: (cb) => ipcRenderer.on("event", (e, d) => cb(d)),
});
```

در renderer: `window.myAPI.greet("Ali")` — بدون دسترسی به `require` یا `ipcRenderer` خام.

## چرا contextIsolation مهم است؟

بدون آن، هر JSای که در صفحه اجرا شود (مثلاً XSS یا کتابخانهٔ third-party) می‌تواند `ipcRenderer` را صدا بزند. با contextBridge فقط APIهای تعریف‌شده در دسترس‌اند.

## sandbox mode

با `sandbox: true`، preload فقط به `ipcRenderer`، `contextBridge` و چند API محدود دسترسی دارد — نه `fs`، نه `child_process`. برای preloadهای ساده این کافی است.

## کد جلسه
`src/` — اپ با API تایپ‌دار امن

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- فراموش کردن `contextIsolation: true`
- expose کردن کل `ipcRenderer` (باید wrapper بنویسید)
- sandbox: true با preloadای که `require('fs')` می‌کند → کرش

## جمع‌بندی
- preload = پل امن بین main و renderer
- contextBridge = تنها راه expose کردن API
- حداقل سطح دسترسی را expose کنید
- جلسه بعد: ipcRenderer.send/on
