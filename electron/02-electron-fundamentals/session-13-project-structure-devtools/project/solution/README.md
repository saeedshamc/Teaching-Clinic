# پاسخ پروژه جلسه ۱۳

## ساختار

```
src/
├── main/
│   ├── index.js      # entry point
│   ├── logger.js     # Logger class
│   └── window.js     # window management
├── preload/
│   └── index.js      # contextBridge
└── renderer/
    ├── index.html
    └── renderer.js
```

## main/index.js
```js
const { app, BrowserWindow } = require("electron");
const path = require("path");
const { Logger } = require("./logger");
const { createWindow } = require("./window");

const logger = new Logger();

app.whenReady().then(() => {
  logger.info("App ready");
  createWindow();
});
```

## main/logger.js
```js
class Logger {
  constructor() { this.logs = []; }
  info(msg, ...args) { this.logs.push(`[INFO] ${msg}`); console.log(msg); }
  warn(msg, ...args) { this.logs.push(`[WARN] ${msg}`); console.warn(msg); }
  error(msg, ...args) { this.logs.push(`[ERROR] ${msg}`); console.error(msg); }
  getLogs() { return this.logs; }
}
module.exports = { Logger };
```

## main/window.js
```js
const { BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile(path.join(__dirname, "../renderer/index.html"));
  return win;
}

module.exports = { createWindow };
```
