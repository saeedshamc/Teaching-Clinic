const { app, BrowserWindow, ipcMain, utilityProcess } = require("electron");
const path = require("path");

let win;
const utilities = new Map();
let utilId = 0;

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
  utilities.forEach(u => u.kill());
  process.platform !== "darwin" && app.quit();
});

function createUtility() {
  const id = ++utilId;
  const child = utilityProcess.fork(
    path.join(__dirname, "utility/image-processor.js"),
    [],
    {
      env: { ELECTRON_RUN_AS_NODE: "1" },
      serviceName: `image-processor-${id}`,
      stdio: "pipe",
    }
  );

  child.on("message", (msg) => {
    win?.webContents.send("utility:message", { id, ...msg });
  });
  child.on("exit", (code) => {
    utilities.delete(id);
    win?.webContents.send("utility:exit", { id, code });
  });

  utilities.set(id, child);
  return { id, pid: child.pid };
}

ipcMain.handle("utility:create", () => createUtility());
ipcMain.handle("utility:process", (e, id, imageData) => {
  const child = utilities.get(id);
  if (!child) throw new Error("Utility not found");
  child.postMessage({ type: "process", data: imageData });
  return "sent";
});
ipcMain.handle("utility:ping", (e, id) => {
  utilities.get(id)?.postMessage({ type: "ping" });
  return "sent";
});
ipcMain.handle("utility:kill", (e, id) => {
  const child = utilities.get(id);
  if (child) { child.kill(); utilities.delete(id); return "killed"; }
  return "not found";
});
ipcMain.handle("utility:list", () => [...utilities.keys()]);
