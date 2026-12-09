const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { PythonSidecar } = require("./sidecar-manager");

let win;
let sidecar;

app.whenReady().then(async () => {
  sidecar = new PythonSidecar(path.join(__dirname, "sidecar", "processor.py"));
  try {
    await sidecar.start();
    console.log("Python sidecar ready");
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

// ---------- IPC ----------
ipcMain.handle("sidecar:ping", async () => {
  if (!sidecar || !sidecar.ready) throw new Error("sidecar not running");
  return sidecar.send({ value: 21, tag: "ping" });
});

ipcMain.handle("sidecar:process", async (_e, record) => {
  if (!sidecar || !sidecar.ready) throw new Error("sidecar not running");
  // Validate input before crossing process boundary
  if (typeof record !== "object" || record === null) {
    throw new Error("record must be an object");
  }
  return sidecar.send(record);
});

ipcMain.handle("sidecar:batch", async (_e, records) => {
  if (!sidecar || !sidecar.ready) throw new Error("sidecar not running");
  if (!Array.isArray(records) || records.length > 1000) {
    throw new Error("records must be an array of at most 1000 items");
  }
  const results = [];
  for (const rec of records) {
    results.push(await sidecar.send(rec)); // serialized — order preserved
  }
  return results;
});

ipcMain.handle("sidecar:status", () => ({
  running: !!(sidecar && sidecar.ready),
}));
