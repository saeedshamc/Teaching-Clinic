const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { Worker } = require("worker_threads");

let win;
const workers = new Map();
let workerId = 0;

app.whenReady().then(() => {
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
});
app.on("window-all-closed", () => {
  workers.forEach(w => w.terminate());
  process.platform !== "darwin" && app.quit();
});

function createWorker() {
  const id = ++workerId;
  const worker = new Worker(path.join(__dirname, "workers/processor.js"), {
    workerData: { id },
  });

  worker.on("message", (msg) => {
    win?.webContents.send("worker:message", { workerId: id, ...msg });
  });
  worker.on("error", (err) => {
    win?.webContents.send("worker:error", { workerId: id, error: err.message });
  });
  worker.on("exit", (code) => {
    workers.delete(id);
    win?.webContents.send("worker:exit", { workerId: id, code });
  });

  workers.set(id, worker);
  return { id };
}

ipcMain.handle("worker:create", () => createWorker());
ipcMain.handle("worker:compute", (e, workerId, data) => {
  const worker = workers.get(workerId);
  if (!worker) throw new Error("Worker not found");
  worker.postMessage({ type: "compute", data });
  return "sent";
});
ipcMain.handle("worker:ping", (e, workerId) => {
  workers.get(workerId)?.postMessage({ type: "ping" });
  return "sent";
});
ipcMain.handle("worker:terminate", (e, workerId) => {
  const worker = workers.get(workerId);
  if (worker) {
    worker.terminate();
    workers.delete(workerId);
    return "terminated";
  }
  return "not found";
});
ipcMain.handle("worker:list", () => [...workers.keys()]);
