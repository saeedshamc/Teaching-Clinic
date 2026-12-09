const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

// ثبت protocol قبل از ready
if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient("myapp", process.execPath, [path.resolve(process.argv[1])]);
  }
} else {
  app.setAsDefaultProtocolClient("myapp");
}

let win;
const pendingLinks = [];

function createWindow() {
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
  win.webContents.on("did-finish-load", () => {
    // deep linkهای در انتظار را بفرست
    pendingLinks.forEach(link => win.webContents.send("deeplink:received", link));
    pendingLinks.length = 0;
  });
}

function handleDeepLink(url) {
  console.log("[deep-link]", url);
  try {
    const parsed = new URL(url);
    const action = parsed.hostname || parsed.pathname.slice(1);
    const params = Object.fromEntries(parsed.searchParams);
    const data = { url, action, params, ts: Date.now() };

    if (win && !win.isDestroyed()) {
      win.show();
      win.webContents.send("deeplink:received", data);
    } else {
      pendingLinks.push(data);
    }
  } catch (e) {
    console.error("Invalid deep link:", url);
  }
}

// Single instance lock
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", (event, argv) => {
    const url = argv.find(arg => arg.startsWith("myapp://"));
    if (url) handleDeepLink(url);
    if (win) { win.show(); win.focus(); }
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => BrowserWindow.getAllWindows().length === 0 && createWindow());
});

// macOS open-url
app.on("open-url", (event, url) => {
  event.preventDefault();
  handleDeepLink(url);
});

app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("deeplink:pending", () => pendingLinks);
