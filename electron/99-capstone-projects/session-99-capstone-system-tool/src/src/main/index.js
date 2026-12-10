const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain, Notification, globalShortcut } = require("electron");
const path = require("path");
const monitor = require("./services/monitor");
const processes = require("./services/processes");
const alerts = require("./services/alerts");

let mainWindow = null;
let tray = null;
let statsHistory = [];
const POLL_INTERVAL = 2000;
const HISTORY_MAX = 60; // 2 minutes of data

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 600,
    minWidth: 700,
    minHeight: 450,
    title: "System Monitor",
    backgroundColor: "#1e1e2e",
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"));
  mainWindow.on("closed", () => { mainWindow = null; });
}

function createTray() {
  // Create a simple tray icon (1x1 PNG placeholder)
  const iconPath = path.join(__dirname, "../assets/icon.png");
  let icon;
  try {
    icon = nativeImage.createFromPath(iconPath);
    if (icon.isEmpty()) throw new Error("empty");
  } catch {
    // Fallback: generate simple icon
    icon = nativeImage.createFromDataURL(
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
    );
  }

  tray = new Tray(icon);
  tray.setToolTip("System Monitor");

  const contextMenu = Menu.buildFromTemplate([
    { label: "Open", click: () => mainWindow?.show() },
    { label: "Quit", click: () => app.quit() },
  ]);
  tray.setContextMenu(contextMenu);
  tray.on("click", () => {
    if (mainWindow) {
      mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show();
    }
  });
}

async function collectStats() {
  const cpu = monitor.getCPUUsage();
  const memory = monitor.getMemoryUsage();
  const disk = await monitor.getDiskUsage();
  const system = monitor.getSystemInfo();

  const stats = {
    timestamp: Date.now(),
    cpu,
    memory,
    disk: Array.isArray(disk) ? disk[0] : disk,
    system,
  };

  // Store in history
  statsHistory.push(stats);
  if (statsHistory.length > HISTORY_MAX) statsHistory.shift();

  // Check alerts
  const firedAlerts = alerts.checkAlerts(stats);

  // Update tray tooltip
  if (tray) {
    tray.setToolTip(`CPU: ${cpu}% | RAM: ${memory.percent}%`);
  }

  // Send to renderer
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("stats:update", { stats, history: statsHistory, alerts: firedAlerts });
  }

  return stats;
}

function setupIPC() {
  ipcMain.handle("stats:get", async () => {
    const stats = await collectStats();
    return { stats, history: statsHistory };
  });

  ipcMain.handle("processes:list", async () => {
    return processes.getProcesses();
  });

  ipcMain.handle("processes:kill", async (event, pid) => {
    return processes.killProcess(pid);
  });

  ipcMain.handle("alerts:config", async (event, type, config) => {
    alerts.setAlertConfig(type, config);
    return alerts.getAlertConfig();
  });

  ipcMain.handle("alerts:get", async () => {
    return alerts.getAlertConfig();
  });

  ipcMain.handle("export:report", async () => {
    const { dialog } = require("electron");
    const fs = require("fs");
    const result = await dialog.showSaveDialog(mainWindow, {
      title: "Export System Report",
      defaultPath: `system-report-${Date.now()}.json`,
      filters: [{ name: "JSON", extensions: ["json"] }],
    });
    if (result.canceled) return { ok: false };

    const report = {
      exportedAt: new Date().toISOString(),
      system: monitor.getSystemInfo(),
      history: statsHistory,
    };
    fs.writeFileSync(result.filePath, JSON.stringify(report, null, 2));
    return { ok: true, path: result.filePath };
  });
}

app.whenReady().then(() => {
  createWindow();
  createTray();
  setupIPC();

  // Start polling
  collectStats();
  setInterval(collectStats, POLL_INTERVAL);

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  // Keep running in tray on macOS
  if (process.platform !== "darwin") app.quit();
});

app.on("before-quit", () => {
  globalShortcut.unregisterAll();
});
