# جلسه ۹۵ — WebContentsView

## اهداف یادگیری
- WebContentsView چیست و چه فرقی با BrowserView دارد
- چه زمانی از آن استفاده کنیم
- Multi-view layout در یک پنجره
- Communication بین view ها
- Migration از BrowserView

## پیش‌نیازها
- جلسه‌های ۱۴-۱۶: process model و session
- جلسه ۴۲: چند پنجره

## مدت زمان پیشنهادی
۴۵ دقیقه

## WebContentsView چیست؟

`WebContentsView` (از Electron 30+) جایگزین `BrowserView` است — یک web content را داخل یک `BaseWindow`/`BrowserWindow` نمایش می‌دهد، جدا از window's own webContents.

```js
const { BaseWindow, WebContentsView } = require("electron");
```

## تفاوت با BrowserWindow

- `BrowserWindow` = یک window با یک webContents
- `WebContentsView` = یک view داخل window — می‌توانید چندتا داشته باشید
- `BaseWindow` = window بدون webContents — برای composition

## الگوی اصلی

```js
const { app, BaseWindow, WebContentsView } = require("electron");

app.whenReady().then(() => {
  const win = new BaseWindow({ width: 1000, height: 700 });

  // Sidebar view
  const sidebar = new WebContentsView();
  sidebar.webContents.loadFile("sidebar.html");
  win.contentView.addChildView(sidebar);
  sidebar.setBounds({ x: 0, y: 0, width: 250, height: 700 });

  // Main view
  const main = new WebContentsView();
  main.webContents.loadFile("main.html");
  win.contentView.addChildView(main);
  main.setBounds({ x: 250, y: 0, width: 750, height: 700 });
});
```

## Use Cases

- **IDE-like apps**: sidebar + editor + terminal
- **Browser apps**: tabs + content
- **Dashboard**: multiple panels
- **Plugin system**: isolated web contents

## Communication بین View ها

View ها مستقیماً communicate نمی‌کنند — از main process به‌عنوان mediator استفاده می‌شود:

```js
// main.js
sidebar.webContents.on("ipc-message", (e, channel, data) => {
  main.webContents.send("navigate", data);
});
```

## Migration از BrowserView

```js
// OLD — BrowserView (deprecated)
const view = new BrowserView();
win.addBrowserView(view);
view.setBounds({ x: 0, y: 0, width: 800, height: 600 });

// NEW — WebContentsView
const view = new WebContentsView();
win.contentView.addChildView(view);
view.setBounds({ x: 0, y: 0, width: 800, height: 600 });
```

## کد جلسه
`src/` — پروژه با:
- `main.js` — BaseWindow + ۲ WebContentsView
- `sidebar.html` — navigation panel
- `main.html` — content area
- IPC برای communication

## نکات
- `BaseWindow` برای composition بدون own webContents
- هر view webPreferences جداگانه دارد
- `setBounds` برای positioning
- `removeChildView` برای cleanup
- sandbox/security همان‌طور اعمال می‌شود

## جمع‌بندی
- WebContentsView = modern BrowserView
- BaseWindow + چند view = flexible layouts
- IPC برای communication
- جلسه بعد: Offscreen Rendering و Accessibility
