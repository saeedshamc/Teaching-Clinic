# جلسه ۴۲ — مدیریت چند پنجره

## اهداف یادگیری
- چند BrowserWindow با state management
- window registry و lifecycle
- IPC بین پنجره‌ها از طریق main
- window state persistence (position/size)
- parent-child window relationships
- window focus management
- Capstone فاز ۴

## پیش‌نیازها
- جلسه ۴۱: Protocol و Deep Link

## مدت زمان پیشنهادی
۶۰ دقیقه

## Window Registry

```js
class WindowManager {
  constructor() {
    this.windows = new Map(); // id → BrowserWindow
    this.state = new Map();  // id → {x,y,width,height}
  }

  create(id, options = {}) {
    const win = new BrowserWindow({
      width: options.width || 800,
      height: options.height || 600,
      x: options.x,
      y: options.y,
      webPreferences: {
        preload: path.join(__dirname, "preload.js"),
        contextIsolation: true,
        nodeIntegration: false,
      },
    });
    this.windows.set(id, win);
    win.on("closed", () => this.windows.delete(id));
    return win;
  }

  get(id) { return this.windows.get(id); }
  close(id) { this.windows.get(id)?.close(); }
  focus(id) { this.windows.get(id)?.focus(); }
  broadcast(channel, data) {
    for (const win of this.windows.values()) {
      win.webContents.send(channel, data);
    }
  }
}
```

## Window State Persistence

```js
win.on("resize", saveState);
win.on("move", saveState);
win.on("close", saveState);

function saveState() {
  const bounds = win.getBounds();
  state.set(id, bounds);
  fs.writeFileSync(STATE_FILE, JSON.stringify([...state.entries()]));
}
```

## IPC بین پنجره‌ها

```js
// window A → window B از طریق main
ipcMain.on("window:send-to", (event, targetId, channel, data) => {
  const target = windows.get(targetId);
  target?.webContents.send(channel, data);
});
```

## کد جلسه
`src/` — Window Manager کامل

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- window reference بعد از close → memory leak
- state save در هر resize → performance issue (debounce)
- IPC به پنجرهٔ بسته → error

## جمع‌بندی
- WindowManager class برای مدیریت
- state persistence با debounce
- IPC routing از طریق main
- جلسه بعد: فاز ۵ — ذخیره‌سازی و شبکه
