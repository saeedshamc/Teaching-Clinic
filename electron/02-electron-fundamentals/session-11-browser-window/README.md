# جلسه ۱۱ — BrowserWindow عمیق

## اهداف یادگیری
- تمام گزینه‌های BrowserWindow
- رویدادهای window و webContents
- `loadURL` در برابر `loadFile`
- پنجره‌های modal و child
- `webContents` methods
- customize window (frame، titleBarStyle)

## پیش‌نیازها
- جلسه ۱۰: معماری Main/Renderer

## مدت زمان پیشنهادی
۷۵ دقیقه

## BrowserWindow Options

```js
const { BrowserWindow } = require("electron");

const win = new BrowserWindow({
  // ابعاد
  width: 1200,
  height: 800,
  minWidth: 800,
  minHeight: 600,
  maxWidth: 1920,
  maxHeight: 1080,

  // ظاهر
  title: "My App",
  backgroundColor: "#1e1e2e",
  frame: true,              // false = بدون frame (frameless)
  titleBarStyle: "hidden",  // hiddenInset, hidden, default
  transparent: false,        // پنجره شفاف
  alwaysOnTop: false,
  skipTaskbar: false,
  fullscreenable: true,
  resizable: true,
  movable: true,
  minimizable: true,
  maximizable: true,
  closable: true,

  // حالت
  show: false,              // false = ساخت نامرئی، بعد show()
  center: true,
  fullscreen: false,
  kiosk: false,             // kiosk mode (بدون exit)
  alwaysOnTop: false,

  // webPreferences
  webPreferences: {
    preload: path.join(__dirname, "preload.js"),
    contextIsolation: true,
    nodeIntegration: false,
    sandbox: true,
    webSecurity: true,
    allowRunningInsecureContent: false,
  },

  // icon
  icon: path.join(__dirname, "assets", "icon.png"),
});
```

## رویدادهای Window

```js
win.on("ready-to-show", () => {
  win.show(); // نمایش بعد از آماده شدن
});

win.on("focus", () => console.log("Window focused"));
win.on("blur", () => console.log("Window blurred"));
win.on("maximize", () => console.log("Maximized"));
win.on("unmaximize", () => console.log("Unmaximized"));
win.on("minimize", () => console.log("Minimized"));
win.on("restore", () => console.log("Restored"));
win.on("move", () => console.log("Moved"));
win.on("resize", () => console.log("Resized"));
win.on("close", (event) => {
  // event.preventDefault() برای جلوگیری از بستن
  console.log("Window closing");
});
win.on("closed", () => {
  console.log("Window closed");
  win = null;
});
```

## webContents — کنترل محتوا

```js
// لود کردن
win.loadURL("https://example.com");
win.loadFile("index.html");
win.loadURL(`data:text/html,<h1>Hello</h1>`);

// ناوبری
win.webContents.goBack();
win.webContents.goForward();
win.webContents.reload();
win.webContents.reloadIgnoringCache();
win.webContents.stop();

// DevTools
win.webContents.openDevTools();
win.webContents.closeDevTools();
win.webContents.toggleDevTools();
win.webContents.isDevToolsOpened();

// Execute JavaScript در renderer
const result = await win.webContents.executeJavaScript("document.title");
console.log(result); // عنوان صفحه

// Captures
const image = await win.webContents.capturePage();
// image.toPNG() → Buffer

// Print
win.webContents.print();
win.webContents.printToPDF({}).then(pdf => {
  fs.writeFileSync("output.pdf", pdf);
});
```

## پنجره‌های Modal و Child

```js
// Modal — فرزند که والد را block می‌کند
const child = new BrowserWindow({
  parent: mainWindow,    // پنجره والد
  modal: true,           // modal dialog
  width: 400,
  height: 300,
});
child.loadFile("dialog.html");

// Child بدون modal
const child2 = new BrowserWindow({
  parent: mainWindow,
  width: 600,
  height: 400,
});
```

## Multi-Window Management

```js
const windows = new Map();

function createWindow(id, options = {}) {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    ...options,
  });

  win.loadFile(`windows/${id}.html`);
  windows.set(id, win);

  win.on("closed", () => {
    windows.delete(id);
  });

  return win;
}

// استفاده
createWindow("main");
createWindow("settings", { width: 600, height: 400 });
createWindow("about", { modal: true, parent: windows.get("main") });

// دسترسی به پنجره‌ها
windows.get("main").focus();
windows.get("settings").close();
```

## کد جلسه

`src/main.js` — BrowserWindow با options کامل
`src/preload.js` — bridge
`src/index.html` — UI با کنترل‌های پنجره
`src/renderer.js` — window controls

```bash
cd src
npm install
npm start
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `win is null` | پنجره بسته شده | `win.on("closed")` چک کنید |
| `loadURL` fail | URL اشتباه یا CORS | URL را چک کنید |
| `executeJavaScript` error | JS در renderer خطا دارد | try/catch اضافه کنید |

## جمع‌بندی

- BrowserWindow options برای customize کامل
- `webContents` برای کنترل محتوا و ناوبری
- Modal و child windows برای dialogs
- Multi-window management با Map
- جلسه بعد: چرخه‌ی عمر app
