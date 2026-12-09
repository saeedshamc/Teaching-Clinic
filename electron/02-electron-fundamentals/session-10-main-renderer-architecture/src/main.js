// جلسه ۱۰ — Main Process
// این فایل در Node.js environment اجرا می‌شود
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 600,
    minHeight: 400,
    title: "Electron Architecture Demo",
    webPreferences: {
      // امنیت — همیشه این‌ها را فعال نگه دارید
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,   // جدا کردن contextها
      nodeIntegration: false,   // Node.js در renderer نیست
      sandbox: true,            // renderer sandboxed
    },
  });

  // لود کردن فایل HTML
  mainWindow.loadFile("index.html");

  // باز کردن DevTools در development
  if (process.env.NODE_ENV === "development") {
    mainWindow.webContents.openDevTools();
  }

  // رویداد بستن پنجره
  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  // لاگ در Main Process console
  console.log("Main Process: Window created");
}

// IPC Handlers — گوش دادن به پیام‌های Renderer
ipcMain.on("get-app-info", (event) => {
  console.log("Main received: get-app-info");
  event.returnValue = {
    version: app.getVersion(),
    platform: process.platform,
    arch: process.arch,
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
  };
});

ipcMain.handle("get-system-info", async () => {
  const os = require("os");
  return {
    cpus: os.cpus().length,
    totalMemory: os.totalmem(),
    freeMemory: os.freemem(),
    uptime: os.uptime(),
    hostname: os.hostname(),
    platform: os.platform(),
    release: os.release(),
  };
});

// Lifecycle
app.whenReady().then(() => {
  console.log("Main Process: App ready");
  createWindow();

  // macOS: وقتی dock icon کلیک می‌شود
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  console.log("Main Process: All windows closed");
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", () => {
  console.log("Main Process: Before quit");
});

app.on("will-quit", () => {
  console.log("Main Process: Will quit");
});
