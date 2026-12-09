# جلسه ۳۴ — System Tray

## اهداف یادگیری
- `Tray` برای آیکون system tray
- `nativeImage` برای آیکون
- context menu برای tray
- tooltip و double-click
- tray در Windows/Linux/macOS
- hide/show window از tray
- tray badge و status

## پیش‌نیازها
- جلسه ۳۳: Menu

## مدت زمان پیشنهادی
۵۰ دقیقه

## Tray basics

```js
const { Tray, Menu, nativeImage, app } = require("electron");
const path = require("path");

let tray;

app.whenReady().then(() => {
  const icon = nativeImage.createFromPath(path.join(__dirname, "assets/icon.png"));
  tray = new Tray(icon.resize({ width: 16, height: 16 }));

  tray.setToolTip("My App");
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: "Show", click: () => win.show() },
    { type: "separator" },
    { label: "Quit", click: () => app.quit() },
  ]));

  tray.on("click", () => win.show());
  tray.on("double-click", () => win.show());
});
```

## آیکون

```js
// فایل PNG
const icon = nativeImage.createFromPath("icon.png");

// یا از Buffer
const icon = nativeImage.createFromBuffer(buffer);

// resize برای tray (معمولاً 16x16 یا 22x22)
tray.setImage(icon.resize({ width: 16 }));
```

## hide/show window

```js
win.on("close", (e) => {
  if (!app.isQuitting) {
    e.preventDefault();
    win.hide(); // به tray برو نه quit
  }
});
```

## کد جلسه
`src/` — اپ با tray icon و context menu

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- آیکون نامرئی در tray (سفید روی سفید در macOS)
- فراموش کردن resize آیکون
- tray بعد از app.quit پاک نمی‌شود → memory leak

## جمع‌بندی
- Tray = آیکون system tray
- context menu برای quick actions
- hide/show window pattern
- جلسه بعد: Notification
