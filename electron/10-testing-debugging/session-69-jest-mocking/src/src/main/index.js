// Electron main — thin glue
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const calc = require("./services/calculator");
const fileService = require("./services/file-service");

let win;

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 800, height: 600,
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

// IPC handlers
ipcMain.handle("calc:add", (_e, a, b) => calc.add(a, b));
ipcMain.handle("calc:multiply", (_e, a, b) => calc.multiply(a, b));
ipcMain.handle("config:read", (_e, p) => fileService.readConfig(p));
ipcMain.handle("config:write", (_e, p, data) => fileService.writeConfig(p, data));
