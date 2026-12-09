# جلسه ۱۰ — معماری Main/Renderer و اولین اپ Electron

## اهداف یادگیری
- درک معماری دو پروسه‌ای Electron
- نقش Main Process و Renderer Process
- `app` lifecycle و `BrowserWindow`
- `preload` script و `contextBridge`
- `contextIsolation` و `nodeIntegration`
- اولین اپ Electron کامل

## پیش‌نیازها
- فاز ۱ کامل (جلسات ۱–۹)

## مدت زمان پیشنهادی
۷۵–۹۰ دقیقه

## معماری Electron

Electron از **دو نوع پروسه** تشکیل شده:

```
┌─────────────────────────────────────────────────┐
│                  Electron App                    │
├─────────────────────┬───────────────────────────┤
│   Main Process      │   Renderer Process(es)    │
│   (Node.js)         │   (Chromium)              │
│                     │                           │
│  - ایجاد پنجره     │  - رندر UI (HTML/CSS/JS)   │
│  - دسترسی به OS     │  - دسترسی به DOM          │
│  - Native modules   │  - DevTools               │
│  - Menu, Tray, ...  │  - Web APIs               │
│                     │                           │
│  ┌───────────────┐  │  ┌─────────────────────┐  │
│  │  app.js       │  │  │  index.html         │  │
│  │  (entry)      │──┼──│  renderer.js        │  │
│  └───────────────┘  │  │  preload.js         │  │
│                     │  └─────────────────────┘  │
└─────────────────────┴───────────────────────────┘
         │                        │
         └────── IPC ─────────────┘
              (ipcMain/ipcRenderer)
```

### Main Process

- **یک** پروسه در هر اپ — entry point از `package.json` `main` خوانده می‌شود
- دسترسی کامل به Node.js APIs: `fs`، `path`، `child_process`، etc.
- ساخت و مدیریت `BrowserWindow`ها
- دسترسی به Electron APIs: `app`، `BrowserWindow`، `Menu`، `Tray`، `ipcMain`

### Renderer Process

- **چند** پروسه — هر `BrowserWindow` یک renderer دارد
- Chromium — HTML/CSS/JS مثل مرورگر
- **به‌صورت پیش‌فرض Node.js ندارد** (`nodeIntegration: false`)
- برای ارتباط با Main باید از `preload` + `contextBridge` استفاده کند

## webPreferences — تنظیمات امنیتی

```js
const win = new BrowserWindow({
  webPreferences: {
    preload: path.join(__dirname, "preload.js"),
    contextIsolation: true,   // ✅ renderer و main جدا
    nodeIntegration: false,   // ✅ Node.js در renderer نیست
    sandbox: true,            // ✅ renderer sandboxed
  },
});
```

| گزینه | مقدار امن | توضیح |
|---|---|---|
| `contextIsolation` | `true` | جدا کردن contextهای main و renderer |
| `nodeIntegration` | `false` | عدم دسترسی renderer به Node.js |
| `sandbox` | `true` | محدود کردن renderer |
| `webSecurity` | `true` | Same-origin policy |

## IPC — ارتباط بین پروسه‌ها

Renderer و Main نمی‌توانند مستقیم با هم صحبت کنند. باید از **IPC** (Inter-Process Communication) استفاده کنند:

```
Renderer                    Main
   │                          │
   │  ipcRenderer.send()      │
   │ ────────────────────────>│  ipcMain.on()
   │                          │
   │  ipcRenderer.invoke()    │
   │ ────────────────────────>│  ipcMain.handle()
   │                          │
   │ <────────────────────────│  event.sender.send()
   │  ipcRenderer.on()        │
```

## ساختار پروژه

```
my-app/
├── package.json
├── main.js          # Main Process entry
├── preload.js       # Preload script (bridge)
├── index.html       # UI
├── renderer.js      # Renderer logic
└── assets/          # images, icons
```

## کد جلسه

`src/` شامل یک اپ Electron کامل است:

```bash
cd src
npm install
npm start
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `Cannot find module 'electron'` | npm install نشده | `npm install` |
| پنجره سفید | path اشتباه | `path.join(__dirname, "index.html")` |
| `require is not defined` | ESM/CJS mismatch | `type` در package.json را چک کنید |
| `contextIsolation` error | preload در context اشتباه | preload باید در `webPreferences` باشد |

## جمع‌بندی

- Electron = Main (Node.js) + Renderer (Chromium)
- `contextIsolation: true` و `nodeIntegration: false` برای امنیت
- `preload` + `contextBridge` برای ارتباط امن
- IPC برای پیام‌رسانی بین پروسه‌ها
- جلسه بعد: BrowserWindow عمیق
