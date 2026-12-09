// جلسه ۱۲ — App Lifecycle کامل
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let mainWindow;

// Single Instance Lock
const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  console.log("Another instance is running — quitting");
  app.quit();
} else {
  app.on("second-instance", (event, commandLine, workingDirectory) => {
    console.log("Second instance attempted:", commandLine);

    // Deep link handling برای ویندوز/Linux
    const url = commandLine.find((arg) => arg.startsWith("myapp://"));
    if (url) {
      console.log("Deep link received:", url);
      handleDeepLink(url);
    }

    // فوکوس پنجره موجود
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 600,
    title: "App Lifecycle Demo",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile("index.html");

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// Deep link handler
function handleDeepLink(url) {
  console.log("Handling deep link:", url);
  // myapp://action?param=value
  const parsed = new URL(url);
  const action = parsed.hostname;
  const params = Object.fromEntries(parsed.searchParams);

  console.log(`Action: ${action}, Params:`, params);

  // ارسال به renderer
  if (mainWindow) {
    mainWindow.webContents.send("deep-link", { action, params });
  }
}

// Lifecycle events
app.on("ready", () => {
  console.log("App ready event");
});

app.whenReady().then(() => {
  console.log("App whenReady — creating window");
  createWindow();

  // macOS: dock icon کلیک
  app.on("activate", () => {
    console.log("App activate (macOS)");
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("browser-window-created", (event, window) => {
  console.log("Browser window created:", window.id);
});

app.on("web-contents-created", (event, contents) => {
  console.log("Web contents created:", contents.id);
});

app.on("window-all-closed", () => {
  console.log("All windows closed");
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", (event) => {
  console.log("Before quit — saving state...");
  // ذخیره state، بستن connectionها
});

app.on("will-quit", (event) => {
  console.log("Will quit — final cleanup");
  // globalShortcut.unregisterAll();
});

app.on("quit", (event, exitCode) => {
  console.log(`App quit with code: ${exitCode}`);
});

app.on("certificate-error", (event, webContents, url, error, certificate, callback) => {
  console.log("Certificate error:", error);
  // callback(true) برای ignore، callback(false) برای block
  callback(false);
});

// macOS file handling
app.on("open-file", (event, filePath) => {
  event.preventDefault();
  console.log("Open file:", filePath);
});

// macOS URL handling
app.on("open-url", (event, url) => {
  event.preventDefault();
  console.log("Open URL:", url);
  handleDeepLink(url);
});

// IPC برای deep link info
ipcMain.handle("get-deep-link-info", () => {
  return {
    protocol: "myapp://",
    platform: process.platform,
    isPackaged: app.isPackaged,
  };
});
