const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let win;
let monitorInterval = null;

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 900, height: 650,
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile(path.join(__dirname, "..", "renderer", "index.html"));
  win.webContents.openDevTools();

  // ---------- Memory monitor ----------
  startMonitor();
});

function startMonitor() {
  if (monitorInterval) clearInterval(monitorInterval);
  monitorInterval = setInterval(() => {
    const metrics = app.getAppMetrics();
    const mem = process.memoryUsage();
    win?.webContents.send("mem:update", {
      main: {
        rss: mem.rss,
        heapUsed: mem.heapUsed,
        heapTotal: mem.heapTotal,
        external: mem.external,
      },
      processes: metrics.map(m => ({
        type: m.type,
        pid: m.pid,
        memoryMB: m.memory.workingSetSize / 1024,
        cpu: m.cpu.percentCPUUsage,
      })),
      ts: Date.now(),
    });
  }, 2000);
}

app.on("window-all-closed", () => {
  if (monitorInterval) clearInterval(monitorInterval);
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});

// ---------- IPC ----------
ipcMain.handle("mem:snapshot", () => {
  const mem = process.memoryUsage();
  return {
    rssMB: (mem.rss / 1048576).toFixed(1),
    heapUsedMB: (mem.heapUsed / 1048576).toFixed(1),
    heapTotalMB: (mem.heapTotal / 1048576).toFixed(1),
    externalMB: (mem.external / 1048576).toFixed(1),
  };
});

ipcMain.handle("mem:gc", () => {
  if (global.gc) {
    global.gc();
    return { gc: true };
  }
  return { gc: false, note: "run with --js-flags=--expose-gc" };
});

ipcMain.handle("mem:processes", () =>
  app.getAppMetrics().map(m => ({
    type: m.type,
    pid: m.pid,
    memoryMB: (m.memory.workingSetSize / 1024).toFixed(1),
    cpu: m.cpu.percentCPUUsage.toFixed(1),
  }))
);

ipcMain.handle("mem:renderer", async () => {
  if (!win) return null;
  const data = await win.webContents.executeJavaScript(`JSON.stringify({
    usedMB: (performance.memory.usedJSHeapSize/1048576).toFixed(1),
    totalMB: (performance.memory.totalJSHeapSize/1048576).toFixed(1),
    limitMB: (performance.memory.jsHeapSizeLimit/1048576).toFixed(1),
  })`);
  return JSON.parse(data);
});
