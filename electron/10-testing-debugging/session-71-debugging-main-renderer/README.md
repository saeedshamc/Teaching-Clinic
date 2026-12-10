# جلسه ۷۱ — دیباگ Main Process و Renderer

## اهداف یادگیری
- `--inspect` برای main process debugging
- DevTools در renderer
- `--remote-debugging-port` برای attach کردن Chrome DevTools
- VS Code launch configurations
- breakpoint در main و preload
- log forwarding از renderer به main
- error boundaries و uncaught exception handling

## پیش‌نیازها
- جلسه ۱۳: DevTools
- آشنایی با VS Code debugger

## مدت زمان پیشنهادی
۵۰ دقیقه

## دیباگ Main Process

### روش ۱: `--inspect`

```bash
# در package.json
"start": "electron . --inspect=9229"
# یا
"start": "electron --inspect=9229 ."
```

سپس در Chrome:
```
chrome://inspect
```

یا مستقیم:
```
http://localhost:9229/json
```

### روش ۲: VS Code launch.json

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Main",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron",
      "runtimeArgs": ["."],
      "cwd": "${workspaceFolder}/src",
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    },
    {
      "name": "Debug Main + Renderer",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron",
      "runtimeArgs": ["--inspect=9229", "."],
      "cwd": "${workspaceFolder}/src",
      "console": "integratedTerminal",
      "port": 9229
    }
  ]
}
```

### روش ۳: `--remote-debugging-port` برای renderer

```bash
electron . --remote-debugging-port=8315
```

سپس در Chrome:
```
http://localhost:8315
```

این به شما DevTools کامل Chromium برای renderer می‌دهد — حتی اگر `openDevTools()` غیرفعال باشد.

## دیباگ Preload

Preload در sandbox اجرا می‌شود و Node debugger به آن attach نمی‌شود. برای دیباگ:
1. `sandbox: false` موقتاً (فقط dev)
2. یا از `console.log` در preload — لاگ‌ها در DevTools console renderer ظاهر می‌شوند
3. یا از `ipcRenderer.send` برای فرستادن لاگ به main

## Log Forwarding

```js
// preload.js
const { contextBridge, ipcRenderer } = require("electron");

// Forward console to main
const origLog = console.log;
console.log = (...args) => {
  ipcRenderer.send("log:renderer", args.map(String).join(" "));
  origLog(...args);
};

contextBridge.exposeInMainWorld("api", {});
```

```js
// main.js
ipcMain.on("log:renderer", (_e, msg) => {
  console.log("[renderer]", msg);
});
```

## Error Handling

```js
// main.js — global error handlers
process.on("uncaughtException", (err) => {
  console.error("Uncaught exception:", err);
  // log to file, notify user, but don't crash silently
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
});

// renderer errors
win.webContents.on("render-process-gone", (_e, details) => {
  console.error("Renderer crashed:", details);
});

win.webContents.on("unresponsive", () => {
  console.warn("Renderer unresponsive");
  // show dialog, offer reload
});
```

## کد جلسه
`src/` — اپی با:
- `--inspect` script در package.json
- `.vscode/launch.json` برای VS Code debugging
- log forwarding از renderer به main
- error handlers
- یک button که عمداً error می‌اندازد برای تست

## نکات
- `--inspect` فقط در dev — در production غیرفعال (Fuse `EnableNodeCliInspectArguments: false`)
- `console.log` در preload به DevTools console می‌رود نه terminal
- `webContents.on('console-message')` برای گرفتن console logs از renderer در main

## خطاهای رایج
- `--inspect` port already in use → port دیگر استفاده کنید
- breakpoint در preload کار نمی‌کند → sandbox:false یا console.log
- renderer crash → `render-process-gone` را handle کنید
- `ELECTRON_RUN_AS_NODE` → main process به Node تبدیل می‌شود و Electron APIs کار نمی‌کنند

## جمع‌بندی
- `--inspect` برای main
- `--remote-debugging-port` برای renderer
- VS Code launch.json برای integrated debugging
- Log forwarding برای preload
- جلسه بعد: Logging و Error Tracking
