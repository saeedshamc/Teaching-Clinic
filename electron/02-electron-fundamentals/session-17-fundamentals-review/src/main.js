// Capstone — Secure Notes App (مرور جلسات ۱۰-۱۶)
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const STORE = path.join(app.getPath("userData"), "notes.json");
const windows = new Map();
let counter = 0;

function loadNotes() {
  try { return JSON.parse(fs.readFileSync(STORE, "utf8")); }
  catch { return []; }
}
function saveNotes(notes) {
  fs.writeFileSync(STORE, JSON.stringify(notes, null, 2));
}

function createWindow() {
  const id = ++counter;
  const win = new BrowserWindow({
    width: 700, height: 500,
    title: `Notes ${id}`,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html", { query: { id: String(id) } });
  windows.set(id, win);
  win.on("closed", () => windows.delete(id));
  win.webContents.on("render-process-gone", (e, wc, d) => {
    if (d.reason === "crashed") wc.reload();
  });
  // لینک‌های خارجی در مرورگر سیستم
  win.webContents.setWindowOpenHandler(({ url }) => {
    require("electron").shell.openExternal(url);
    return { action: "deny" };
  });
  return win;
}

ipcMain.handle("notes:list", () => loadNotes());
ipcMain.handle("notes:add", (e, note) => {
  const notes = loadNotes();
  notes.push({ id: Date.now(), text: note.text, ts: Date.now() });
  saveNotes(notes);
  return notes;
});
ipcMain.handle("notes:delete", (e, id) => {
  const notes = loadNotes().filter(n => n.id !== id);
  saveNotes(notes);
  return notes;
});
ipcMain.handle("notes:new-window", () => createWindow().id);

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => BrowserWindow.getAllWindows().length === 0 && createWindow());
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());
