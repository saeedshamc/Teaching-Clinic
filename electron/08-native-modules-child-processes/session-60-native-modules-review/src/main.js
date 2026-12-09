const { app, BrowserWindow, ipcMain, utilityProcess } = require("electron");
const { Worker } = require("worker_threads");
const { execFile } = require("child_process");
const path = require("path");
const fs = require("fs");
const os = require("os");

let win;
const activeWorkers = new Map(); // id -> Worker
const activeUtils = new Map();   // id -> utilityProcess

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 1000, height: 700,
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
  for (const w of activeWorkers.values()) w.terminate();
  for (const u of activeUtils.values()) u.kill();
  if (process.platform !== "darwin") app.quit();
});
app.on("before-quit", () => {
  for (const w of activeWorkers.values()) w.terminate();
  for (const u of activeUtils.values()) u.kill();
});

// ---------- child_process: system info ----------
ipcMain.handle("sys:info", () => new Promise((resolve) => {
  const cmd = process.platform === "win32" ? "systeminfo" : "uname -a";
  execFile(cmd, [], { timeout: 10000, maxBuffer: 1024 * 1024 }, (err, stdout) => {
    if (err) return resolve({ error: err.message, raw: null });
    resolve({
      platform: process.platform,
      arch: process.arch,
      cpus: os.cpus().length,
      totalMemMB: Math.round(os.totalmem() / 1048576),
      freeMemMB: Math.round(os.freemem() / 1048576),
      uptime: Math.round(os.uptime()),
      loadavg: os.loadavg(),
      raw: stdout.slice(0, 2000),
    });
  });
}));

// ---------- Worker thread: file checksum ----------
ipcMain.handle("worker:hash", (_e, filePath) => {
  return new Promise((resolve, reject) => {
    // Validate path — must exist and be a file
    try {
      const stat = fs.statSync(filePath);
      if (!stat.isFile()) throw new Error("not a file");
      if (stat.size > 2 * 1024 * 1024 * 1024) throw new Error("file too large (>2GB)");
    } catch (e) {
      return reject(new Error(`invalid file: ${e.message}`));
    }

    const id = `hash-${Date.now()}`;
    const worker = new Worker(path.join(__dirname, "workers", "hasher.worker.js"), {
      workerData: { filePath },
    });
    activeWorkers.set(id, worker);

    const progress = [];
    worker.on("message", (msg) => {
      if (msg.type === "progress") {
        progress.push(msg);
        win?.webContents.send("worker:progress", { id, ...msg });
      } else if (msg.type === "done") {
        activeWorkers.delete(id);
        resolve(msg);
      } else if (msg.type === "error") {
        activeWorkers.delete(id);
        reject(new Error(msg.error));
      }
    });
    worker.on("error", (err) => {
      activeWorkers.delete(id);
      reject(err);
    });
    worker.on("exit", (code) => {
      if (code !== 0) {
        activeWorkers.delete(id);
        reject(new Error(`worker exited with code ${code}`));
      }
    });
  });
});

ipcMain.handle("worker:cancel", (_e, id) => {
  const w = activeWorkers.get(id);
  if (w) { w.terminate(); activeWorkers.delete(id); }
});

// ---------- utilityProcess: log analysis ----------
ipcMain.handle("util:analyze", (_e, filePath) => {
  return new Promise((resolve, reject) => {
    try {
      const stat = fs.statSync(filePath);
      if (!stat.isFile()) throw new Error("not a file");
      if (stat.size > 500 * 1024 * 1024) throw new Error("file too large (>500MB)");
    } catch (e) {
      return reject(new Error(`invalid file: ${e.message}`));
    }

    const child = utilityProcess.fork(path.join(__dirname, "utility", "log-processor.js"), [], {
      serviceName: "log-processor",
      stdio: "pipe",
      allowLoadingUnsignedLibraries: false,
    });

    const id = `util-${Date.now()}`;
    activeUtils.set(id, child);

    child.once("message", (msg) => {
      activeUtils.delete(id);
      child.kill();
      if (msg.type === "error") reject(new Error(msg.error));
      else resolve(msg);
    });

    child.once("exit", (code) => {
      if (activeUtils.has(id)) {
        activeUtils.delete(id);
        reject(new Error(`utility process exited (${code})`));
      }
    });

    // Pass data via workerData-like mechanism: utilityProcess supports
    // env and argv; simplest is to send message after spawn.
    child.postMessage({ filePath });
  });
});
