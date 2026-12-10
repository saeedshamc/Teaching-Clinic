const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let win;
const notes = new Map();
let seq = 1;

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

// IPC
ipcMain.handle("calc:add", (_e, a, b) => {
  if (typeof a !== "number" || typeof b !== "number") throw new Error("numbers required");
  return a + b;
});

ipcMain.handle("notes:list", () => [...notes.values()]);
ipcMain.handle("notes:add", (_e, title) => {
  if (typeof title !== "string" || !title.trim()) throw new Error("title required");
  const n = { id: `n${seq++}`, title: title.trim(), createdAt: Date.now() };
  notes.set(n.id, n);
  return n;
});
ipcMain.handle("notes:delete", (_e, id) => notes.delete(id));
