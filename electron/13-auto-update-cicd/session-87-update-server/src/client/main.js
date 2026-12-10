const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { autoUpdater } = require("electron-updater");

const UPDATE_SERVER = process.env.UPDATE_SERVER || "http://localhost:3000";

let updateState = { status: "idle", version: null, progress: 0 };

function sendStatus(win) {
  if (win && !win.isDestroyed()) {
    win.webContents.send("update:status", updateState);
  }
}

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 600, height: 400,
    webPreferences: {
      preload: path.join(__dirname, "..", "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.loadFile(path.join(__dirname, "index.html"));

  if (app.isPackaged) {
    autoUpdater.setFeedURL({
      provider: "generic",
      url: `${UPDATE_SERVER}/myapp/`,
    });

    autoUpdater.on("checking-for-update", () => {
      updateState = { ...updateState, status: "checking" };
      sendStatus(win);
    });

    autoUpdater.on("update-available", (info) => {
      updateState = { ...updateState, status: "available", version: info.version };
      sendStatus(win);
    });

    autoUpdater.on("update-not-available", () => {
      updateState = { ...updateState, status: "idle" };
      sendStatus(win);
    });

    autoUpdater.on("download-progress", (p) => {
      updateState = { ...updateState, status: "downloading", progress: p.percent };
      sendStatus(win);
    });

    autoUpdater.on("update-downloaded", (info) => {
      updateState = { ...updateState, status: "downloaded", version: info.version };
      sendStatus(win);
    });

    autoUpdater.on("error", (err) => {
      updateState = { ...updateState, status: "error", error: err.message };
      sendStatus(win);
    });

    setTimeout(() => autoUpdater.checkForUpdates(), 3000);
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("update:check", () => autoUpdater.checkForUpdates());
ipcMain.handle("update:download", () => autoUpdater.downloadUpdate());
ipcMain.handle("update:install", () => autoUpdater.quitAndInstall());
ipcMain.handle("update:status", () => updateState);
