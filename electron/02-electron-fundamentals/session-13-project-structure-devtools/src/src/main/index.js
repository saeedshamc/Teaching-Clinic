// جلسه ۱۳ — Main Process با ساختار ماژولار
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

// Logger ساده
class Logger {
  constructor() {
    this.logs = [];
  }

  info(msg, ...args) {
    const line = `[INFO] ${msg} ${args.join(" ")}`;
    console.log(line);
    this.logs.push(line);
  }

  warn(msg, ...args) {
    const line = `[WARN] ${msg} ${args.join(" ")}`;
    console.warn(line);
    this.logs.push(line);
  }

  error(msg, ...args) {
    const line = `[ERROR] ${msg} ${args.join(" ")}`;
    console.error(line);
    this.logs.push(line);
  }

  getLogs() {
    return this.logs;
  }
}

const logger = new Logger();

let mainWindow;

function createWindow() {
  logger.info("Creating main window");

  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    title: "Project Structure Demo",
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"));

  // DevTools در development
  if (process.env.NODE_ENV === "development") {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// IPC Handlers
ipcMain.handle("get-logs", () => {
  return logger.getLogs();
});

ipcMain.handle("get-app-path", () => {
  return {
    appPath: app.getAppPath(),
    userData: app.getPath("userData"),
    documents: app.getPath("documents"),
    downloads: app.getPath("downloads"),
    desktop: app.getPath("desktop"),
  };
});

// Lifecycle
app.whenReady().then(() => {
  logger.info("App ready");
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  logger.info("All windows closed");
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", () => {
  logger.info("Before quit");
});
