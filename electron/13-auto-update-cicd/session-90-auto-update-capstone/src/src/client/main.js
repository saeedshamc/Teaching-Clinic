const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { autoUpdater } = require("electron-updater");
const Store = require("electron-store");

const store = new Store();
const UPDATE_SERVER = process.env.UPDATE_SERVER || "http://localhost:3000";

let updateState = {
  status: "idle",
  version: null,
  progress: 0,
  channel: store.get("updateChannel", "stable"),
  error: null,
};

function sendStatus(win) {
  if (win && !win.isDestroyed()) {
    win.webContents.send("update:status", updateState);
  }
}

function getFeedUrl() {
  const channel = store.get("updateChannel", "stable");
  return `${UPDATE_SERVER}/myapp/${channel}/`;
}

function setupUpdater(win) {
  if (!app.isPackaged) {
    console.log("Dev mode — updater disabled");
    return;
  }

  autoUpdater.setFeedURL({
    provider: "generic",
    url: getFeedUrl(),
  });

  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;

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

  // Check on startup + every hour
  setTimeout(() => autoUpdater.checkForUpdates(), 3000);
  setInterval(() => autoUpdater.checkForUpdates(), 60 * 60 * 1000);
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
  setupUpdater(win);
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// IPC handlers
ipcMain.handle("update:check", () => autoUpdater.checkForUpdates());
ipcMain.handle("update:download", () => autoUpdater.downloadUpdate());
ipcMain.handle("update:install", () => autoUpdater.quitAndInstall());
ipcMain.handle("update:status", () => updateState);
ipcMain.handle("update:set-channel", (_, channel) => {
  store.set("updateChannel", channel);
  updateState = { ...updateState, channel };
  autoUpdater.setFeedURL({
    provider: "generic",
    url: getFeedUrl(),
  });
  return { ok: true, channel };
});
ipcMain.handle("update:get-channel", () => store.get("updateChannel", "stable"));
