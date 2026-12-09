// جلسه ۱۵ — webContents و Navigation Events
const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("path");

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 900, height: 650,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const wc = win.webContents;

  // لاگ همهٔ رویدادهای navigation
  wc.on("did-start-navigation", (e, url, inPage, isMainFrame) => {
    if (isMainFrame) console.log(`[nav-start] ${url}`);
  });
  wc.on("did-navigate", (e, url) => console.log(`[navigated] ${url}`));
  wc.on("did-navigate-in-page", (e, url) => console.log(`[in-page] ${url}`));
  wc.on("did-fail-load", (e, code, desc, url) =>
    console.log(`[fail] ${code} ${desc} ${url}`));
  wc.on("page-title-updated", (e, title) => console.log(`[title] ${title}`));
  wc.on("dom-ready", () => console.log("[dom-ready]"));

  // جلوگیری از navigation به خارج از اپ
  wc.on("will-navigate", (event, url) => {
    const allowed = url.startsWith("file://") || url.includes("localhost");
    console.log(`[will-navigate] ${url} allowed=${allowed}`);
    if (!allowed) {
      event.preventDefault();
      shell.openExternal(url); // در مرورگر سیستم باز کن
    }
  });

  // لینک‌های target=_blank در مرورگر سیستم باز شوند
  wc.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  win.loadFile("index.html");
  win.webContents.openDevTools();
}

ipcMain.handle("navigate-to", (e, url) => {
  win.loadURL(url).catch(console.error);
});
ipcMain.handle("go-back", () => win.webContents.navigationHistory.goBack());
ipcMain.handle("go-forward", () => win.webContents.navigationHistory.goForward());
ipcMain.handle("reload", () => win.webContents.reload());
ipcMain.handle("get-url", () => win.webContents.getURL());
ipcMain.handle("get-title", () => win.webContents.getTitle());

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => BrowserWindow.getAllWindows().length === 0 && createWindow());
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());
