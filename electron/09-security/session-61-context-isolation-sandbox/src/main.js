const { app, BrowserWindow, ipcMain, nativeTheme } = require("electron");
const path = require("path");

let win;

// In-memory store for the demo (real apps: sqlite/electron-store)
const notes = new Map();
let noteSeq = 1;

app.whenReady().then(() => {
  // ---------- SECURE window (the only one we ship) ----------
  win = new BrowserWindow({
    width: 800, height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,   // separate JS world for preload
      nodeIntegration: false,   // no require/process in renderer
      sandbox: true,            // OS-level Chromium sandbox
      webSecurity: true,        // same-origin policy enforced
      allowRunningInsecureContent: false,
    },
  });
  win.loadFile("index.html");

  // ---------- DEMO window: insecure config (for comparison only) ----------
  // This window exists to SHOW what an insecure config looks like.
  // Never ship this in production.
  if (process.env.DEMO_INSECURE === "1") {
    const bad = new BrowserWindow({
      width: 600, height: 400,
      webPreferences: {
        contextIsolation: false,
        nodeIntegration: true,
        sandbox: false,
      },
    });
    bad.loadURL("data:text/html,<h1>INSECURE: nodeIntegration=true, contextIsolation=false</h1><script>document.write('require available: '+(typeof require))</script>");
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});

// ---------- IPC handlers (main = trusted side) ----------
ipcMain.handle("app:info", () => ({
  electron: process.versions.electron,
  node: process.versions.node,
  chrome: process.versions.chrome,
  platform: process.platform,
}));

ipcMain.handle("notes:list", () => [...notes.values()]);

ipcMain.handle("notes:add", (_e, { title }) => {
  // Server-side validation again (never trust renderer)
  if (typeof title !== "string" || title.trim().length === 0 || title.length > 200) {
    throw new Error("invalid title");
  }
  const note = { id: `n${noteSeq++}`, title: title.trim(), createdAt: Date.now() };
  notes.set(note.id, note);
  return note;
});

ipcMain.handle("notes:delete", (_e, id) => {
  if (typeof id !== "string") throw new Error("invalid id");
  return notes.delete(id);
});

ipcMain.handle("theme:get", () => nativeTheme.shouldUseDarkColors ? "dark" : "light");
nativeTheme.on("updated", () => {
  win?.webContents.send("theme:changed", nativeTheme.shouldUseDarkColors ? "dark" : "light");
});
