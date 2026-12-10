const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

// Deferred require — loaded lazily when needed
let benchModule = null;
function getBench() {
  if (!benchModule) {
    // Use dynamic import for ESM in CommonJS main
    benchModule = import(path.join(__dirname, "bench.js"));
  }
  return benchModule;
}

let mainWindow = null;
const startupTime = Date.now();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900, height: 700,
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    mainWindow.loadURL(devUrl);
  } else {
    mainWindow.loadFile(path.join(__dirname, "..", "..", "renderer", "index.html"));
  }

  // Report startup time to renderer once loaded
  mainWindow.webContents.on("did-finish-load", () => {
    const loadTime = Date.now() - startupTime;
    mainWindow.webContents.send("app:startup-time", loadTime);
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// IPC: run benchmark on demand
ipcMain.handle("bench:run", async () => {
  const bench = await getBench();
  const { runBenchmark } = bench;
  return runBenchmark();
});

ipcMain.handle("app:get-startup-time", () => {
  return Date.now() - startupTime;
});
