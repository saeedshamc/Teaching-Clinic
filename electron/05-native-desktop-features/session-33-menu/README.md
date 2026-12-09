# جلسه ۳۳ — Menu

## اهداف یادگیری
- `Menu` و `MenuItem` در Electron
- `Menu.setApplicationMenu`
- منوی application (macOS) و File/Edit/View
- accelerator برای shortcutها
- `Menu.popup` برای context menu
- roles استاندارد (undo, copy, paste...)
- منوی dynamic و قابل تغییر

## پیش‌نیازها
- جلسه ۳۲: RTL و فارسی

## مدت زمان پیشنهادی
۵۰ دقیقه

## ساختار Menu

```js
const { Menu, MenuItem, app, BrowserWindow } = require("electron");

const template = [
  {
    label: "File",
    submenu: [
      { label: "New", accelerator: "CmdOrCtrl+N", click: () => createWindow() },
      { type: "separator" },
      { label: "Quit", role: "quit" },
    ],
  },
  {
    label: "Edit",
    submenu: [
      { role: "undo" }, { role: "redo" },
      { type: "separator" },
      { role: "cut" }, { role: "copy" }, { role: "paste" },
    ],
  },
];

const menu = Menu.buildFromTemplate(template);
Menu.setApplicationMenu(menu);
```

## Roles

به‌جای click handler دستی، roles کار آماده می‌کنند:
`undo`, `redo`, `cut`, `copy`, `paste`, `selectAll`, `quit`, `reload`, `toggleDevTools`, `resetZoom`, `zoomIn`, `zoomOut`

## Context Menu

```js
// در renderer یا main
win.webContents.on("context-menu", (event, params) => {
  const menu = Menu.buildFromTemplate([
    { label: "Copy", role: "copy" },
    { label: "Paste", role: "paste", enabled: params.editFlags.canPaste },
  ]);
  menu.popup({ window: win });
});
```

## Accelerator

`CmdOrCtrl+Shift+I` — روی macOS Command، روی Win/Linux Ctrl. برای DevTools: `role: "toggleDevTools"`.

## کد جلسه
`src/` — اپ با منوی کامل

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- `Menu.setApplicationMenu` قبل از `app.whenReady()` → کرش
- accelerator تداخل با OS یا مرورگر
- فراموش کردن `type: "separator"` بین گروه‌ها

## جمع‌بندی
- Menu.buildFromTemplate + setApplicationMenu
- roles برای قابلیت‌های استاندارد
- context-menu event برای right-click
- جلسه بعد: Tray
