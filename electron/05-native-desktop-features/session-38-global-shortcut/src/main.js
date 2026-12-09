const { app, BrowserWindow, globalShortcut, ipcMain } = require("electron");
const path = require("path");

let win;
const shortcuts = new Map();

function createWindow() {
  win = new BrowserWindow({
    width: 800, height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html");
}

function registerShortcut(accelerator, action) {
  const success = globalShortcut.register(accelerator, () => {
    console.log(`[shortcut] ${accelerator} triggered`);
    if (action === "show") {
      win.show(); win.focus();
    } else if (action === "hide") {
      win.hide();
    } else if (action === "toggle") {
      win.isVisible() ? win.hide() : win.show();
    } else if (action === "quit") {
      app.quit();
    }
    win.webContents.send("shortcut:triggered", { accelerator, action });
  });
  shortcuts.set(accelerator, success);
  return success;
}

app.whenReady().then(() => {
  createWindow();

  registerShortcut("CommandOrControl+Shift+S", "show");
  registerShortcut("CommandOrControl+Shift+H", "hide");
  registerShortcut("CommandOrControl+Shift+T", "toggle");
  registerShortcut("CommandOrControl+Shift+Q", "quit");
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("shortcut:list", () =>
  [...shortcuts.entries()].map(([acc, ok]) => ({ accelerator: acc, registered: ok })));
ipcMain.handle("shortcut:register", (e, acc, action) => registerShortcut(acc, action));
ipcMain.handle("shortcut:unregister", (e, acc) => {
  globalShortcut.unregister(acc);
  shortcuts.delete(acc);
  return true;
});
