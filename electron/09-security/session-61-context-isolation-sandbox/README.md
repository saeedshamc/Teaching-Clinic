# جلسه ۶۱ — Context Isolation و Sandbox

## اهداف یادگیری
- چرا `contextIsolation` مهم‌ترین تنظیم امنیتی است
- تفاوت sandboxed و unsandboxed renderer
- preload script با sandbox: چه APIهایی در دسترس است
- `contextBridge` و الگوی expose محدود
- تشخیص وضعیت sandbox در runtime

## پیش‌نیازها
- جلسه ۱۸: preload و contextBridge
- جلسه ۲۴: امنیت IPC

## مدت زمان پیشنهادی
۵۰ دقیقه

## مدل تهدید

اگر `contextIsolation: false` باشد، صفحهٔ renderer و preload در **یک global scope** share می‌کنند. هر XSS یا محتوای مخرب می‌تواند به `require`, `process`, `Buffer` دسترسی پیدا کند = RCE کامل.

با `contextIsolation: true` (پیش‌فرض از Electron 12):
- preload در یک context جدا اجرا می‌شود
- فقط چیزهایی که با `contextBridge.exposeInMainWorld` expose کنید در صفحه visible است
- `require` در renderer در دسترس نیست (با sandbox فعال)

## sandbox: true چه فرقی دارد؟

| | sandbox: true | sandbox: false |
|---|---|---|
| renderer process | Chromium sandbox (مثل مرورگر) | بدون OS-level sandbox |
| Node APIs در renderer | فقط subset محدود (ipcRenderer, contextBridge, events, timers, url) | همهٔ Node APIs |
| preload | فقط sandboxed APIs | full Node |
| امنیت | بالاتر | پایین‌تر |

**قانون:** همیشه `sandbox: true` مگر اینکه preload به ماژول‌های Node نیاز داشته باشد (مثلاً `electron-store` در preload — که بهتر است به main منتقل شود).

## کد جلسه
مقایسهٔ سه پیکربندی و یک اپ نمونه:

1. **امن (پیش‌فرض درس):** `contextIsolation: true, nodeIntegration: false, sandbox: true`
2. **ناامن (فقط برای مقایسه):** `contextIsolation: false, nodeIntegration: true` — در README توضیح داده شده، در کد اصلی نیست
3. **Middle ground:** `contextIsolation: true, sandbox: false` — وقتی preload به Node نیاز دارد

`src/` — اپی که هر سه window را با پیکربندی‌های مختلف باز می‌کند تا تفاوت را ببینید، به‌علاوهٔ یک پنجرهٔ امن که API محدود expose می‌کند.

## الگوی expose امن

```js
// preload.js
const { contextBridge, ipcRenderer } = require("electron");

// خوب: فقط توابع موردنیاز، بدون اشیای خام
contextBridge.exposeInMainWorld("api", {
  getNotes: () => ipcRenderer.invoke("notes:list"),
  addNote: (title) => ipcRenderer.invoke("notes:add", { title }),
});

// بد: expose کردن کل ipcRenderer یا event emitter
// contextBridge.exposeInMainWorld("bad", ipcRenderer); // هرگز!
```

## تشخیص وضعیت در runtime

```js
// در main
console.log("sandboxed:", win.webContents.getLastWebPreferences().sandbox);

// در renderer (sandboxed)
console.log("isSandboxed:", typeof process !== "undefined" && process.sandbox);
```

## نکات امنیتی
- هرگز `nodeIntegration: true` در production
- `webSecurity: false` هرگز — آن را فقط برای تست local نشانی HTTP بدانید
- `allowRunningInsecureContent: false` (پیش‌فرض)
- preload را کوچک و audit‌شده نگه دارید

## خطاهای رایج
- `require is not defined` در renderer → یعنی sandbox/contextIsolation درست کار می‌کند؛ از `window.api` استفاده کنید
- preload با `sandbox: true` و `require('fs')` → crash؛ fs را به main منتقل کنید
- `contextBridge` فقط primitive و function pass می‌کند — Date, Map, class instance نه

## جمع‌بندی
- `contextIsolation: true` + `sandbox: true` + `nodeIntegration: false` = مثلث امنیت
- preload = تنها پل بین دو جهان
- expose حداقلی، validation دوطرفه
- جلسه بعد: CSP و Permissions Policy
