const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { registerHandlers } = require("./services/ipc-handlers");

let win;

app.whenReady().then(() => {
  registerHandlers(ipcMain, require("./services/expenses"));

  win = new BrowserWindow({
    width: 900, height: 650,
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
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});
