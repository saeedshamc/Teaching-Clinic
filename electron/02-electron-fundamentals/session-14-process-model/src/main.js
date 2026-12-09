// جلسه ۱۴ — Process Model
const { app, BrowserWindow, ipcMain, utilityProcess } = require("electron");
const path = require("path");

let mainWindow;
let utilityProcessInstance = null;

console.log(`Main Process starting — PID: ${process.pid}, Type: ${process.type}`);

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 600,
    title: "Process Model Demo",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false, // برای utilityProcess نیاز است
    },
  });

  mainWindow.loadFile("index.html");

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  // DevTools
  mainWindow.webContents.openDevTools();
}

// Crash handling
app.on("render-process-gone", (event, webContents, details) => {
  console.log("Renderer process gone:", details);
  console.log("Reason:", details.reason);
  console.log("Exit code:", details.exitCode);

  if (details.reason === "crashed") {
    console.log("Attempting to reload...");
    webContents.reload();
  }
});

app.on("child-process-gone", (event, details) => {
  console.log("Child process gone:", details);
});

app.on("gpu-process-crashed", (event, killed) => {
  console.log("GPU process crashed, killed:", killed);
});

// Utility Process برای کارهای سنگین
function startUtilityProcess() {
  if (utilityProcessInstance) {
    console.log("Utility process already running");
    return;
  }

  utilityProcessInstance = utilityProcess.fork(
    path.join(__dirname, "utility.js"),
    [],
    {
      env: { ELECTRON_RUN_AS_NODE: "1" },
    }
  );

  utilityProcessInstance.on("message", (result) => {
    console.log("Utility process result:", result);
    if (mainWindow) {
      mainWindow.webContents.send("utility-result", result);
    }
  });

  utilityProcessInstance.on("exit", (code) => {
    console.log("Utility process exited with code:", code);
    utilityProcessInstance = null;
  });

  console.log("Utility process started — PID:", utilityProcessInstance.pid);
}

// IPC Handlers
ipcMain.handle("get-process-info", () => {
  return {
    mainPid: process.pid,
    mainType: process.type,
    platform: process.platform,
    arch: process.arch,
    versions: process.versions,
  };
});

ipcMain.handle("start-utility", () => {
  startUtilityProcess();
  return "started";
});

ipcMain.handle("stop-utility", () => {
  if (utilityProcessInstance) {
    utilityProcessInstance.kill();
    utilityProcessInstance = null;
    return "stopped";
  }
  return "not running";
});

ipcMain.handle("send-to-utility", (event, data) => {
  if (utilityProcessInstance) {
    utilityProcessInstance.postMessage(data);
    return "sent";
  }
  return "utility not running";
});

ipcMain.handle("crash-renderer", () => {
  // شبیه‌سازی کرش renderer
  if (mainWindow) {
    mainWindow.webContents.forcefullyCrashRenderer();
  }
});

// Lifecycle
app.whenReady().then(() => {
  console.log("App ready");
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (utilityProcessInstance) {
    utilityProcessInstance.kill();
  }
  if (process.platform !== "darwin") {
    app.quit();
  }
});
