const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const asarReader = require("./asar-reader");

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
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// IPC: get app info from inside asar
ipcMain.handle("asar:info", () => {
  return {
    appPath: app.getAppPath(),
    isPackaged: app.isPackaged,
    inAsar: asarReader.isInAsar(app.getAppPath()),
    appInfo: asarReader.getAppInfo(),
    files: asarReader.listAppFiles(),
  };
});
