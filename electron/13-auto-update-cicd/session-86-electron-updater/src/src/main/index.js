const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { autoUpdater } = require("electron-updater");

// Update state for renderer
let updateState = {
  status: "idle", // idle | checking | available | downloading | downloaded | error
  version: null,
  progress: 0,
  error: null,
};

function sendUpdateStatus(win) {
  if (win && !win.isDestroyed()) {
    win.webContents.send("update:status", updateState);
  }
}

function setupAutoUpdater(win) {
  if (!app.isPackaged) {
    console.log("Dev mode — auto-updater disabled");
    return;
  }

  autoUpdater.autoDownload = false; // manual download
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on("checking-for-update", () => {
    updateState = { ...updateState, status: "checking" };
    sendUpdateStatus(win);
  });

  autoUpdater.on("update-available", (info) => {
    updateState = { ...updateState, status: "available", version: info.version };
    sendUpdateStatus(win);
  });

  autoUpdater.on("update-not-available", () => {
    updateState = { ...updateState, status: "idle" };
    sendUpdateStatus(win);
  });

  autoUpdater.on("download-progress", (progress) => {
    updateState = { ...updateState, status: "downloading", progress: progress.percent };
    sendUpdateStatus(win);
  });

  autoUpdater.on("update-downloaded", (info) => {
    updateState = { ...updateState, status: "downloaded", version: info.version };
    sendUpdateStatus(win);
  });

  autoUpdater.on("error", (err) => {
    updateState = { ...updateState, status: "error", error: err.message };
    sendUpdateStatus(win);
  });

  // Check on startup (with delay)
  setTimeout(() => autoUpdater.checkForUpdates(), 5000);
}

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 600, height: 400,
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile(path.join(__dirname, "..", "renderer", "index.html"));

  setupAutoUpdater(win);
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// IPC handlers
ipcMain.handle("update:check", async () => {
  try {
    await autoUpdater.checkForUpdates();
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle("update:download", async () => {
  try {
    await autoUpdater.downloadUpdate();
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle("update:install", () => {
  autoUpdater.quitAndInstall();
});

ipcMain.handle("update:get-status", () => updateState);
