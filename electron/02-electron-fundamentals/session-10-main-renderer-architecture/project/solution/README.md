# پاسخ پروژه جلسه ۱۰ — System Monitor App

ساختار `src/` این جلسه را دنبال کنید. نکات کلیدی:

## main.js
```js
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html");
}

ipcMain.handle("get-system-info", async () => {
  const os = require("os");
  return {
    cpus: os.cpus().length,
    totalMemory: os.totalmem(),
    freeMemory: os.freemem(),
    uptime: os.uptime(),
    hostname: os.hostname(),
  };
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
```

## preload.js
```js
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("api", {
  getSystemInfo: () => ipcRenderer.invoke("get-system-info"),
});
```

## renderer.js
```js
async function load() {
  const info = await window.api.getSystemInfo();
  document.getElementById("info").innerHTML = `
    CPUs: ${info.cpus}
    RAM: ${(info.totalMemory / 1024 / 1024 / 1024).toFixed(1)} GB
    Uptime: ${info.uptime.toFixed(0)}s
    Host: ${info.hostname}
  `;
}
load();
```
