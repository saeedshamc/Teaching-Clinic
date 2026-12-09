const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { SidecarClient } = require("./sidecar-client");
const serial = require("./serial");

let win;
let sidecar;

app.whenReady().then(async () => {
  sidecar = new SidecarClient("sidecar-demo");
  try {
    await sidecar.start();
    console.log("Go sidecar ready");
  } catch (err) {
    console.error("Sidecar failed:", err.message);
  }

  win = new BrowserWindow({
    width: 900, height: 650,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html");
  win.webContents.openDevTools();
});

app.on("window-all-closed", () => {
  if (sidecar) sidecar.stop();
  if (process.platform !== "darwin") app.quit();
});
app.on("before-quit", () => sidecar && sidecar.stop());
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});

// ---------- Sidecar IPC ----------
ipcMain.handle("go:echo", (_e, value) => {
  if (!sidecar || !sidecar.ready) throw new Error("sidecar not running");
  if (typeof value !== "number" || !isFinite(value)) throw new Error("value must be a finite number");
  return sidecar.request({ op: "echo", value });
});

ipcMain.handle("go:stats", (_e, values) => {
  if (!sidecar || !sidecar.ready) throw new Error("sidecar not running");
  if (!Array.isArray(values) || values.length === 0 || values.length > 100000) {
    throw new Error("values must be a non-empty array (max 100k)");
  }
  if (!values.every((v) => typeof v === "number" && isFinite(v))) {
    throw new Error("all values must be finite numbers");
  }
  return sidecar.request({ op: "stats", values });
});

ipcMain.handle("go:serial-list", () => {
  if (!sidecar || !sidecar.ready) throw new Error("sidecar not running");
  return sidecar.request({ op: "serial-list" });
});

ipcMain.handle("go:status", () => ({ running: !!(sidecar && sidecar.ready) }));

// ---------- Serial port IPC (Node serialport) ----------
ipcMain.handle("serial:list", async () => serial.listAvailable());

ipcMain.handle("serial:read", async (_e, portPath, opts) => {
  // Validate: path must look like a device path, opts bounded
  if (typeof portPath !== "string" || portPath.length > 260) {
    throw new Error("invalid port path");
  }
  const safe = {
    baudRate: Math.min(Math.max(parseInt(opts?.baudRate) || 9600, 300), 4000000),
    durationMs: Math.min(parseInt(opts?.durationMs) || 5000, 60000),
  };
  return serial.readLines(portPath, safe);
});

ipcMain.handle("serial:transact", async (_e, portPath, data, opts) => {
  if (typeof portPath !== "string" || portPath.length > 260) throw new Error("invalid port path");
  if (typeof data !== "string" || data.length > 4096) throw new Error("data too large or invalid");
  const safe = {
    baudRate: Math.min(Math.max(parseInt(opts?.baudRate) || 9600, 300), 4000000),
    timeoutMs: Math.min(parseInt(opts?.timeoutMs) || 3000, 30000),
  };
  return serial.transact(portPath, data, safe);
});
