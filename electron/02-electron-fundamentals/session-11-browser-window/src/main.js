// جلسه ۱۱ — BrowserWindow deep dive
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let mainWindow;
const windows = new Map();

function createMainWindow() {
  mainWindow = new BrowserWindow({
    // ابعاد
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    maxWidth: 1920,
    maxHeight: 1080,

    // ظاهر
    title: "BrowserWindow Demo",
    backgroundColor: "#1e1e2e",
    frame: true,
    titleBarStyle: "default",
    transparent: false,
    alwaysOnTop: false,
    skipTaskbar: false,
    fullscreenable: true,
    resizable: true,
    movable: true,
    minimizable: true,
    maximizable: true,
    closable: true,

    // حالت
    show: false,  // ساخت نامرئی، بعد show()
    center: true,
    fullscreen: false,
    kiosk: false,

    // webPreferences
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });

  // لود کردن
  mainWindow.loadFile("index.html");

  // رویدادها
  mainWindow.on("ready-to-show", () => {
    mainWindow.show();
    console.log("Main window ready-to-show");
  });

  mainWindow.on("focus", () => console.log("Window focused"));
  mainWindow.on("blur", () => console.log("Window blurred"));
  mainWindow.on("maximize", () => console.log("Window maximized"));
  mainWindow.on("unmaximize", () => console.log("Window unmaximized"));
  mainWindow.on("minimize", () => console.log("Window minimized"));
  mainWindow.on("restore", () => console.log("Window restored"));

  mainWindow.on("close", (event) => {
    console.log("Window closing...");
    // event.preventDefault(); // برای جلوگیری از بستن
  });

  mainWindow.on("closed", () => {
    console.log("Main window closed");
    mainWindow = null;
    windows.delete("main");
  });

  windows.set("main", mainWindow);
  return mainWindow;
}

// ساخت پنجره فرزند (modal)
function createModalWindow() {
  if (!mainWindow) return;

  const modal = new BrowserWindow({
    parent: mainWindow,
    modal: true,
    width: 500,
    height: 400,
    title: "Modal Dialog",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  modal.loadFile("modal.html");
  modal.on("closed", () => {
    windows.delete("modal");
  });

  windows.set("modal", modal);
}

// ساخت پنجره دوم
function createSecondWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    title: "Second Window",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadFile("index.html");
  win.on("closed", () => {
    windows.delete("second");
  });

  windows.set("second", win);
  return win;
}

// IPC Handlers
ipcMain.handle("window-minimize", () => {
  mainWindow?.minimize();
});

ipcMain.handle("window-maximize", () => {
  if (mainWindow?.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow?.maximize();
  }
});

ipcMain.handle("window-close", () => {
  mainWindow?.close();
});

ipcMain.handle("window-fullscreen", () => {
  if (mainWindow) {
    mainWindow.setFullScreen(!mainWindow.isFullScreen());
  }
});

ipcMain.handle("window-devtools", () => {
  mainWindow?.webContents.toggleDevTools();
});

ipcMain.handle("create-modal", () => {
  createModalWindow();
});

ipcMain.handle("create-second", () => {
  createSecondWindow();
});

ipcMain.handle("get-window-count", () => {
  return windows.size;
});

ipcMain.handle("execute-js", async (event, code) => {
  if (!mainWindow) return null;
  try {
    return await mainWindow.webContents.executeJavaScript(code);
  } catch (err) {
    return `Error: ${err.message}`;
  }
});

ipcMain.handle("get-window-state", () => {
  if (!mainWindow) return null;
  const bounds = mainWindow.getBounds();
  return {
    width: bounds.width,
    height: bounds.height,
    x: bounds.x,
    y: bounds.y,
    maximized: mainWindow.isMaximized(),
    minimized: mainWindow.isMinimized(),
    fullscreen: mainWindow.isFullScreen(),
  };
});

// Lifecycle
app.whenReady().then(() => {
  console.log("App ready — creating main window");
  createMainWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
