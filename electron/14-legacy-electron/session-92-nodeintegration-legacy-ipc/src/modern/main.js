// MODERN — invoke/handle IPC + contextBridge
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 600, height: 400,
    webPreferences: {
      preload: path.join(__dirname, "..", "preload.js"),
      contextIsolation: true,  // SECURE
      nodeIntegration: false,   // SECURE
      sandbox: true,            // SECURE
    },
  });

  win.loadFile(path.join(__dirname, "index.html"));
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// Modern invoke/handle pattern
ipcMain.handle("app:get-name", () => {
  return "Session92 Modern";
});

ipcMain.handle("app:get-version", () => {
  return app.getVersion();
});
