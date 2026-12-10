const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const logger = require("./services/logger");
const tracker = require("./services/error-tracker");

let win;

app.whenReady().then(async () => {
  await tracker.init();
  logger.info("App starting", { version: app.getVersion() });

  win = new BrowserWindow({
    width: 900, height: 650,
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.webContents.on("render-process-gone", (_e, details) => {
    logger.error("Renderer crashed", { reason: details.reason, exitCode: details.exitCode });
    tracker.captureException(new Error(`Renderer crashed: ${details.reason}`));
  });

  win.loadFile(path.join(__dirname, "..", "renderer", "index.html"));
});

app.on("window-all-closed", () => {
  logger.info("All windows closed");
  if (process.platform !== "darwin") app.quit();
});

// ---------- Global error handlers ----------
process.on("uncaughtException", (err) => {
  logger.error("Uncaught exception", err);
  tracker.captureException(err);
});
process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled rejection", reason);
  tracker.captureException(reason instanceof Error ? reason : new Error(String(reason)));
});

// ---------- IPC: logging ----------
ipcMain.on("log:renderer", (_e, { level, args }) => {
  const safeLevel = ["debug","info","warn","error"].includes(level) ? level : "info";
  logger[safeLevel]("[renderer]", ...(args || []));
});

ipcMain.handle("logs:list", (_e, n) => logger.getRecent(n));
ipcMain.handle("logs:clear", () => logger.clear());
ipcMain.handle("logs:path", () => logger.getPath());
ipcMain.handle("logs:level", (_e, level) => {
  if (["debug","info","warn","error"].includes(level)) {
    logger.setLevel(level);
    return logger.getLevel();
  }
  throw new Error("invalid level");
});

// ---------- IPC: trigger errors for testing ----------
ipcMain.handle("test:throw", () => {
  throw new Error("Test error from IPC");
});
ipcMain.handle("test:async", async () => {
  await new Promise(r => setTimeout(r, 50));
  throw new Error("Async test error");
});
ipcMain.handle("test:capture", (_e, msg) => {
  tracker.captureMessage(msg || "Test message", "warning");
  return { ok: true };
});
