const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain } = require("electron");
const path = require("path");

let win;
let tray;
let isQuitting = false;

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

  // بستن به tray به‌جای quit
  win.on("close", (e) => {
    if (!isQuitting) {
      e.preventDefault();
      win.hide();
    }
  });
}

function createTray() {
  // آیکون ساده با SVG data URL (بدون فایل)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" rx="6" fill="#89b4fa"/><text x="16" y="22" font-size="18" text-anchor="middle" fill="#1e1e2e">A</text></svg>`;
  const icon = nativeImage.createFromDataURL(`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`);

  tray = new Tray(icon.resize({ width: 16, height: 16 }));
  tray.setToolTip("My Electron App");

  const contextMenu = Menu.buildFromTemplate([
    { label: "Show Window", click: () => win.show() },
    { label: "Hide Window", click: () => win.hide() },
    { type: "separator" },
    { label: "Quit", click: () => { isQuitting = true; app.quit(); } },
  ]);
  tray.setContextMenu(contextMenu);

  tray.on("click", () => win.isVisible() ? win.hide() : win.show());
  tray.on("double-click", () => { win.show(); win.focus(); });
}

app.whenReady().then(() => {
  createWindow();
  createTray();
});

app.on("before-quit", () => { isQuitting = true; });
app.on("window-all-closed", () => { /* به tray می‌رویم نه quit */ });

ipcMain.handle("tray:show", () => win.show());
ipcMain.handle("tray:hide", () => win.hide());
ipcMain.handle("tray:quit", () => { isQuitting = true; app.quit(); });
