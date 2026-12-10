const { autoUpdater } = require("electron-updater");
const { ipcMain, BrowserWindow } = require("electron");
const Store = require("electron-store");
const { CHANNELS } = require("../../shared/constants");

const store = new Store();
let mainWindow = null;

autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = true;

function init(mainWin) {
  mainWindow = mainWin;

  autoUpdater.on("checking-for-update", () => {
    sendStatus({ status: "checking" });
  });

  autoUpdater.on("update-available", (info) => {
    sendStatus({ status: "available", version: info.version });
  });

  autoUpdater.on("update-not-available", () => {
    sendStatus({ status: "not-available" });
  });

  autoUpdater.on("download-progress", (progress) => {
    sendStatus({ status: "downloading", percent: Math.round(progress.percent) });
  });

  autoUpdater.on("update-downloaded", (info) => {
    sendStatus({ status: "ready", version: info.version });
  });

  autoUpdater.on("error", (err) => {
    sendStatus({ status: "error", message: err.message });
  });

  // IPC handlers
  ipcMain.handle("updater:check", async () => {
    if (!store.get("autoUpdate", true)) return { status: "disabled" };
    try {
      const result = await autoUpdater.checkForUpdates();
      return { status: "checked", updateInfo: result?.updateInfo };
    } catch (err) {
      return { status: "error", message: err.message };
    }
  });

  ipcMain.handle("updater:download", async () => {
    try {
      await autoUpdater.downloadUpdate();
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  });

  ipcMain.handle("updater:install", () => {
    autoUpdater.quitAndInstall();
  });
}

function sendStatus(data) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("updater:status", data);
  }
}

function checkOnLaunch() {
  if (store.get("autoUpdate", true)) {
    setTimeout(() => autoUpdater.checkForUpdates(), 5000);
  }
}

module.exports = { init, checkOnLaunch };
