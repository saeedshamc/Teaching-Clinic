# پاسخ پروژه جلسه ۱۲ — Lifecycle Manager

```js
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

class LifecycleManager {
  constructor() {
    this.mainWindow = null;
    this.stateFile = path.join(app.getPath("userData"), "app-state.json");
    this.setupSingleInstance();
    this.setupLifecycle();
  }

  setupSingleInstance() {
    const gotLock = app.requestSingleInstanceLock();
    if (!gotLock) {
      app.quit();
      return;
    }

    app.on("second-instance", (event, argv) => {
      const url = argv.find((arg) => arg.startsWith("myapp://"));
      if (url) this.handleDeepLink(url);
      this.focusWindow();
    });
  }

  setupLifecycle() {
    app.whenReady().then(() => {
      this.createWindow();
      app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createWindow();
        }
      });
    });

    app.on("window-all-closed", () => {
      if (process.platform !== "darwin") app.quit();
    });

    app.on("before-quit", () => this.saveState());
    app.on("will-quit", () => this.cleanup());
  }

  createWindow() {
    const state = this.loadState();
    this.mainWindow = new BrowserWindow({
      width: state.width || 800,
      height: state.height || 600,
      webPreferences: {
        preload: path.join(__dirname, "preload.js"),
        contextIsolation: true,
        nodeIntegration: false,
      },
    });

    this.mainWindow.loadFile("index.html");
    this.mainWindow.on("closed", () => { this.mainWindow = null; });
  }

  focusWindow() {
    if (this.mainWindow) {
      if (this.mainWindow.isMinimized()) this.mainWindow.restore();
      this.mainWindow.focus();
    }
  }

  handleDeepLink(url) {
    console.log("Deep link:", url);
    if (this.mainWindow) {
      this.mainWindow.webContents.send("deep-link", url);
    }
  }

  saveState() {
    if (!this.mainWindow) return;
    const bounds = this.mainWindow.getBounds();
    fs.writeFileSync(this.stateFile, JSON.stringify({
      width: bounds.width,
      height: bounds.height,
      x: bounds.x,
      y: bounds.y,
    }));
  }

  loadState() {
    try {
      return JSON.parse(fs.readFileSync(this.stateFile, "utf8"));
    } catch {
      return {};
    }
  }

  cleanup() {
    console.log("Cleanup...");
  }
}

new LifecycleManager();
```
