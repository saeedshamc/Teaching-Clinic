const { app, BrowserWindow, session, ipcMain, shell } = require("electron");
const path = require("path");

const TRUSTED_ORIGINS = [
  "https://example.com",
  "https://www.example.com",
];

let mainWin;
const remoteWins = new Set();

app.whenReady().then(() => {
  // ---------- Main window (local, secure) ----------
  mainWin = new BrowserWindow({
    width: 900, height: 650,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Navigation guards on main window
  mainWin.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith("file://") && !TRUSTED_ORIGINS.some(o => url.startsWith(o))) {
      e.preventDefault();
      console.log("[main] blocked navigation:", url);
      shell.openExternal(url);
    }
  });

  mainWin.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  mainWin.loadFile("index.html");

  // ---------- IPC: open remote content safely ----------
  ipcMain.handle("remote:open", (_e, url) => {
    // Validate URL
    let parsed;
    try { parsed = new URL(url); } catch { throw new Error("invalid URL"); }
    if (parsed.protocol !== "https:") throw new Error("only https allowed");
    if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
      throw new Error("localhost not allowed for remote content");
    }

    // Separate session — no shared cookies/cache with main app
    const remoteSession = session.fromPartition(`remote:${parsed.hostname}`);

    const win = new BrowserWindow({
      width: 1000, height: 700,
      webPreferences: {
        session: remoteSession,
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        // NO preload — remote site gets zero access to our APIs
      },
    });

    // Guards on remote window too
    win.webContents.on("will-navigate", (e, navUrl) => {
      try {
        const nav = new URL(navUrl);
        if (nav.protocol !== "https:") {
          e.preventDefault();
          shell.openExternal(navUrl);
        }
      } catch {
        e.preventDefault();
      }
    });
    win.webContents.setWindowOpenHandler(({ url: u }) => {
      shell.openExternal(u);
      return { action: "deny" };
    });

    win.loadURL(url);
    remoteWins.add(win);
    win.on("closed", () => remoteWins.delete(win));
    return { ok: true };
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});
