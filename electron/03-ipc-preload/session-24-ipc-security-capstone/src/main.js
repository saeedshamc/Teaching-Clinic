const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { checkSender, rateLimit, getAuditLog, validateString } = require("./shared/security");

const notes = new Map();
let nextId = 1;

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 800, height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html");
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

// همهٔ handlerها با چک امنیتی
ipcMain.handle("note:list", (event) => {
  checkSender(event);
  rateLimit(event.sender.id, 60);
  return [...notes.values()];
});

ipcMain.handle("note:add", (event, text) => {
  checkSender(event);
  rateLimit(event.sender.id, 10); // سخت‌گیرانه‌تر برای write
  const clean = validateString(text, "text", 500);
  const note = { id: nextId++, text: clean, ts: Date.now() };
  notes.set(note.id, note);
  return note;
});

ipcMain.handle("note:delete", (event, id) => {
  checkSender(event);
  rateLimit(event.sender.id, 20);
  if (typeof id !== "number") throw new Error("invalid id");
  return notes.delete(id);
});

ipcMain.handle("audit:log", (event) => {
  checkSender(event);
  return getAuditLog();
});
