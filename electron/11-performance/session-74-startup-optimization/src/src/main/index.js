const { app, BrowserWindow, ipcMain, nativeImage } = require("electron");
const path = require("path");

const t0 = Date.now();
const timings = {};

function mark(name) {
  timings[name] = Date.now() - t0;
  console.log(`[startup] ${name}: ${timings[name]}ms`);
}

let win;

app.whenReady().then(() => {
  mark("app.whenReady");

  // ---------- Window with show:false for perceived performance ----------
  win = new BrowserWindow({
    width: 900, height: 650,
    show: false, // hidden until ready-to-show
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  mark("BrowserWindow created");

  win.once("ready-to-show", () => {
    mark("ready-to-show");
    win.show();
  });

  win.webContents.once("did-finish-load", () => {
    mark("did-finish-load");
  });

  win.loadFile(path.join(__dirname, "..", "renderer", "index.html"));

  // ---------- Deferred initialization (non-blocking) ----------
  setImmediate(() => {
    mark("setImmediate (deferred init start)");
    initTray();
    initStore();
    initDb();
    mark("deferred init done");
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});

// ---------- Deferred init functions ----------
function initTray() {
  // Tray setup — deferred because it's not critical for first paint
  try {
    const { Tray, Menu } = require("electron");
    const icon = nativeImage.createFromPath(path.join(__dirname, "..", "renderer", "icon.png"));
    // In real app: create tray with icon
    mark("tray init attempted");
  } catch (e) {
    console.log("[startup] tray skipped:", e.message);
  }
}

function initStore() {
  const { getStore } = require("./lazy-modules");
  getStore(); // triggers lazy load
  mark("store init");
}

function initDb() {
  const { getDb } = require("./lazy-modules");
  getDb();
  mark("db init");
}

// ---------- IPC ----------
ipcMain.handle("perf:timings", () => timings);
ipcMain.handle("perf:mark", (_e, name) => {
  mark(`ipc:${name}`);
  return timings;
});
