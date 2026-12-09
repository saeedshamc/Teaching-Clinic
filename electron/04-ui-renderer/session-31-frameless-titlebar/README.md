# جلسه ۳۱ — Frameless Window و Titlebar سفارشی

## اهداف یادگیری
- `frame: false` در BrowserWindow
- Window Controls Overlay (Windows 11)
- `titleBarStyle` برای macOS
- ساخت titlebar سفارشی با HTML/CSS
- drag region با `-webkit-app-region`
- window controls از renderer با IPC

## پیش‌نیازها
- جلسه ۳۰: Theme System

## مدت زمان پیشنهادی
۵۵ دقیقه

## Frameless Window

```js
new BrowserWindow({
  frame: false,        // بدون frame سیستم‌عامل
  titleBarStyle: "hidden", // macOS: title bar مخفی اما space برای traffic lights
  // یا
  titleBarStyle: "hiddenInset",
});
```

## app-region برای drag

```css
.titlebar {
  -webkit-app-region: drag;  /* این ناحیه قابل drag است */
}
.titlebar button {
  -webkit-app-region: no-drag; /* دکمه‌ها قابل کلیک */
}
```

## Window Controls از Renderer

```js
// preload
contextBridge.exposeInMainWorld("window", {
  minimize: () => ipcRenderer.send("win:minimize"),
  maximize: () => ipcRenderer.send("win:maximize"),
  close: () => ipcRenderer.send("win:close"),
  isMaximized: () => ipcRenderer.invoke("win:is-maximized"),
});

// main
ipcMain.on("win:minimize", e => BrowserWindow.fromWebContents(e.sender).minimize());
ipcMain.on("win:maximize", e => {
  const w = BrowserWindow.fromWebContents(e.sender);
  w.isMaximized() ? w.unmaximize() : w.maximize();
});
ipcMain.on("win:close", e => BrowserWindow.fromWebContents(e.sender).close());
```

## macOS titleBarStyle

| مقدار | رفتار |
|---|---|
| `default` | title bar استاندارد |
| `hidden` | مخفی، فضای خالی برای traffic lights |
| `hiddenInset` | مثل hidden اما inset بیشتر |
| `customButtonsOnHover` | دکمه‌های سفارشی هنگام hover |

## کد جلسه
`src/` — پنجرهٔ frameless با titlebar سفارشی

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- `app-region: drag` روی کل صفحه → هیچ چیز قابل کلیک نیست
- فراموش کردن `no-drag` روی interactive elements
- Windows: بدون `titleBarOverlay` دکمه‌های سیستمی دیده نمی‌شوند

## جمع‌بندی
- frame:false = پنجرهٔ کاملاً سفارشی
- app-region = drag/no-drag
- IPC برای window controls
- جلسه بعد: RTL و رابط فارسی
