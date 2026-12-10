const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");

let win;

// ---------- Global error handlers ----------
process.on("uncaughtException", (err) => {
  console.error("[main] Uncaught exception:", err);
  logError("uncaughtException", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("[main] Unhandled rejection:", reason);
  logError("unhandledRejection", reason);
});

function logError(type, err) {
  const entry = {
    ts: new Date().toISOString(),
    type,
    message: err?.message || String(err),
    stack: err?.stack,
  };
  console.error("[error-log]", JSON.stringify(entry));
  // In production: send to error tracking service
}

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

  // ---------- Renderer crash handling ----------
  win.webContents.on("render-process-gone", (_e, details) => {
    console.error("[main] Renderer gone:", details.reason, details.exitCode);
    dialog.showErrorBox("Renderer Crashed", `Reason: ${details.reason}\nExit code: ${details.exitCode}`);
  });

  win.webContents.on("unresponsive", () => {
    console.warn("[main] Renderer unresponsive");
    const choice = dialog.showMessageBoxSync(win, {
      type: "warning",
      buttons: ["Wait", "Reload", "Close"],
      defaultId: 0,
      message: "The app is not responding.",
      detail: "The renderer process may be stuck in an infinite loop.",
    });
    if (choice === 1) win.reload();
    else if (choice === 2) app.quit();
  });

  // ---------- Console message forwarding ----------
  win.webContents.on("console-message", (_e, level, message, line, sourceId) => {
    const prefix = ["LOG", "WARN", "ERROR"][level] || "LOG";
    console.log(`[renderer:${prefix}] ${message} (${sourceId}:${line})`);
  });

  win.loadFile(path.join(__dirname, "..", "renderer", "index.html"));
  win.webContents.openDevTools();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});

// ---------- IPC ----------
ipcMain.on("log:renderer", (_e, msg) => {
  console.log("[renderer-log]", msg);
});

ipcMain.handle("debug:throw", () => {
  throw new Error("Intentional error for debugging");
});

ipcMain.handle("debug:async-error", async () => {
  await new Promise(r => setTimeout(r, 100));
  throw new Error("Async error for debugging");
});

ipcMain.handle("debug:get-state", () => ({
  uptime: process.uptime(),
  memory: process.memoryUsage(),
  versions: process.versions,
}));
