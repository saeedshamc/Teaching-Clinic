# جلسه ۱۲ — چرخه‌ی عمر app

## اهداف یادگیری
- تمام lifecycle eventهای `app`
- `whenReady` و ترتیب اجرا
- Single Instance Lock
- `second-instance` و deep link handling
- `open-file` و `open-url` (macOS)
- Cleanup قبل از quit
- macOS vs Windows/Linux differences

## پیش‌نیازها
- جلسه ۱۱: BrowserWindow

## مدت زمان پیشنهادی
۶۰–۷۵ دقیقه

## Lifecycle Events

```
app.start()
  │
  ├─► ready ──────────────► createWindow()
  │     │
  │     ├─► activate (macOS dock click)
  │     ├─► browser-window-created
  │     ├─► web-contents-created
  │     │
  │     ├─► window-all-closed ──► quit (non-macOS)
  │     │
  │     └─► before-quit
  │           │
  │           └─► will-quit ──► quit
  │
  ├─► second-instance (single instance lock)
  ├─► open-file (macOS)
  ├─► open-url (macOS deep link)
  └─► certificate-error
```

## کد پایه

```js
const { app, BrowserWindow } = require("electron");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({ width: 800, height: 600 });
  mainWindow.loadFile("index.html");

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// وقتی app آماده است
app.whenReady().then(() => {
  createWindow();
});

// macOS: dock icon کلیک
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// همه پنجره‌ها بسته شدند
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
```

## Single Instance Lock

جلوگیری از اجرای چند نمونه از اپ:

```js
const { app } = require("electron");
const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  // نمونه دیگری در حال اجراست — خارج شو
  app.quit();
} else {
  app.on("second-instance", (event, commandLine, workingDirectory) => {
    // وقتی کاربر اپ را دوباره اجرا می‌کند
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}
```

## Deep Link / Custom Protocol

```js
// ثبت protocol
if (process.defaultApp) {
  // development
  app.setAsDefaultProtocolClient("myapp");
} else {
  // production
  app.setAsDefaultProtocolClient("myapp", process.execPath, [path.resolve(process.argv[1])]);
}

// دریافت URL
app.on("open-url", (event, url) => {
  event.preventDefault();
  console.log("Deep link:", url);
  // myapp://action?param=value
});

// ویندوز/Linux — از argv
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", (event, argv) => {
    const url = argv.find(arg => arg.startsWith("myapp://"));
    if (url) handleDeepLink(url);
  });
}
```

## macOS File Handling

```js
app.on("open-file", (event, filePath) => {
  event.preventDefault();
  console.log("File opened:", filePath);
  // فایل را با اپ باز کنید
});
```

## Cleanup Before Quit

```js
app.on("before-quit", (event) => {
  console.log("Before quit — saving state...");
  // ذخیره state، بستن connectionها، و غیره
});

app.on("will-quit", (event) => {
  console.log("Will quit — final cleanup");
  // globalShortcut.unregisterAll();
  // database.close();
});
```

## Difference Between Platforms

| Event | Windows | macOS | Linux |
|---|---|---|---|
| `window-all-closed` | quits | stays alive | quits |
| `activate` | - | dock click | - |
| `open-file` | - | Finder open | - |
| `open-url` | - | URL scheme | - |

## کد جلسه

`src/main.js` — lifecycle کامل با single instance و deep link
`src/index.html` — UI ساده
`src/preload.js` — bridge

```bash
cd src
npm install
npm start
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `app.whenReady` not called | forgetting | همیشه `whenReady().then()` استفاده کنید |
| `activate` not firing | non-macOS | فقط در macOS کار می‌کند |
| `second-instance` not firing | no single instance lock | `requestSingleInstanceLock()` را صدا بزنید |

## جمع‌بندی

- `whenReady` برای initialization
- `window-all-closed` برای quit (به‌جز macOS)
- `activate` برای macOS dock
- Single instance lock برای جلوگیری از چند نمونه
- `open-url` و `open-file` برای deep links و file associations
- جلسه بعد: ساختار پروژه و DevTools
