// MODERN — safe IPC pattern
const { app, BrowserWindow, ipcMain, dialog } = require("electron");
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

// IPC handlers — only expose what's needed
ipcMain.handle("dialog:open", async () => {
  const result = await dialog.showOpenDialog({ properties: ["openFile"] });
  return result.filePaths[0] || null;
});

ipcMain.handle("app:info", () => {
  return { name: app.getName(), version: app.getVersion() };
});
