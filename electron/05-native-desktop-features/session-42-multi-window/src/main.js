const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const STATE_FILE = path.join(app.getPath("userData"), "window-state.json");
let windowState = {};
let saveTimeout = null;

function loadState() {
  try { windowState = JSON.parse(fs.readFileSync(STATE_FILE, "utf8")); }
  catch {}
}
function saveState() {
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    fs.writeFileSync(STATE_FILE, JSON.stringify(windowState, null, 2));
  }, 500);
}

class WindowManager {
  constructor() {
    this.windows = new Map();
  }

  create(id, options = {}) {
    if (this.windows.has(id)) {
      this.windows.get(id).focus();
      return this.windows.get(id);
    }

    const saved = windowState[id] || {};
    const win = new BrowserWindow({
      width: options.width || saved.width || 800,
      height: options.height || saved.height || 600,
      x: options.x ?? saved.x,
      y: options.y ?? saved.y,
      title: options.title || `Window ${id}`,
      webPreferences: {
        preload: path.join(__dirname, "preload.js"),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
      },
    });

    win.loadFile("index.html", { query: { id, title: options.title || `Window ${id}` } });
    this.windows.set(id, win);

    // save state on changes
    const save = () => {
      windowState[id] = win.getBounds();
      saveState();
    };
    win.on("resize", save);
    win.on("move", save);
    win.on("close", save);
    win.on("closed", () => this.windows.delete(id));

    return win;
  }

  get(id) { return this.windows.get(id); }
  close(id) { this.windows.get(id)?.close(); this.windows.delete(id); }
  focus(id) { this.windows.get(id)?.focus(); }
  broadcast(channel, data) {
    for (const win of this.windows.values()) {
      if (!win.isDestroyed()) win.webContents.send(channel, data);
    }
  }
  sendTo(id, channel, data) {
    const win = this.windows.get(id);
    if (win && !win.isDestroyed()) win.webContents.send(channel, data);
  }
  list() {
    return [...this.windows.entries()].map(([id, w]) => ({
      id,
      title: w.getTitle(),
      focused: w.isFocused(),
      visible: w.isVisible(),
    }));
  }
}

const wm = new WindowManager();

app.whenReady().then(() => {
  loadState();
  wm.create("main", { title: "Main Window" });
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

// IPC for window management
ipcMain.handle("win:create", (e, id, opts) => {
  wm.create(id, opts);
  return { ok: true };
});
ipcMain.handle("win:close", (e, id) => { wm.close(id); return "closed"; });
ipcMain.handle("win:focus", (e, id) => { wm.focus(id); return "focused"; });
ipcMain.handle("win:list", () => wm.list());
ipcMain.handle("win:broadcast", (e, channel, data) => {
  wm.broadcast(channel, data);
  return "sent";
});
ipcMain.handle("win:send-to", (e, targetId, channel, data) => {
  wm.sendTo(targetId, channel, data);
  return "sent";
});
