const { app, BrowserWindow, ipcMain, session, globalShortcut } = require("electron");
const path = require("path");
const { setupIPC } = require("./ipc/handlers");
const updater = require("./services/updater");

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: "TaskFlow Pro",
    backgroundColor: "#1e1e2e",
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: true,
    },
  });

  // Security: deny all permission requests by default
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    const allowed = ["clipboard-read", "clipboard-sanitized-write"];
    callback(allowed.includes(permission));
  });

  // Block new windows — open externally instead
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) {
      require("electron").shell.openExternal(url);
    }
    return { action: "deny" };
  });

  mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"));

  // DevTools only in dev
  if (process.argv.includes("--dev")) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on("closed", () => { mainWindow = null; });
}

function setupShortcuts() {
  globalShortcut.register("CommandOrControl+N", () => {
    mainWindow?.webContents.send("shortcut:new-task");
  });
  globalShortcut.register("CommandOrControl+,", () => {
    mainWindow?.webContents.send("shortcut:settings");
  });
}

app.whenReady().then(() => {
  createWindow();
  setupIPC();
  updater.init(mainWindow);
  setupShortcuts();
  updater.checkOnLaunch();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("before-quit", () => {
  globalShortcut.unregisterAll();
});
