// Electron main entry — thin glue over services.
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const calc = require("./services/calculator");
const notes = require("./services/notes");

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

// ---------- IPC handlers (thin wrappers) ----------
ipcMain.handle("calc:add", (_e, a, b) => calc.add(a, b));
ipcMain.handle("calc:divide", (_e, a, b) => calc.divide(a, b));
ipcMain.handle("calc:format", (_e, amount, currency) => calc.formatCurrency(amount, currency));

ipcMain.handle("notes:list", () => notes.list());
ipcMain.handle("notes:add", (_e, title, tags) => notes.add(title, tags));
ipcMain.handle("notes:delete", (_e, id) => notes.remove(id));
ipcMain.handle("notes:byTag", (_e, tag) => notes.findByTag(tag));
