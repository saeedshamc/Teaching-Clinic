const { app, BrowserWindow, shell, ipcMain, dialog } = require("electron");
const path = require("path");
const fs = require("fs");

let win;

app.whenReady().then(() => {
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
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("shell:open-url", async (e, url) => {
  try {
    await shell.openExternal(url);
    return "opened";
  } catch (err) {
    throw new Error("Failed to open URL: " + err.message);
  }
});

ipcMain.handle("shell:open-path", async (e, filePath) => {
  try {
    const err = await shell.openPath(filePath);
    if (err) throw new Error(err);
    return "opened";
  } catch (err) {
    throw new Error("Failed to open: " + err.message);
  }
});

ipcMain.handle("shell:show-item", (e, filePath) => {
  shell.showItemInFolder(filePath);
  return "shown";
});

ipcMain.handle("shell:beep", () => { shell.beep(); return "beeped"; });

ipcMain.handle("shell:trash", async (e, filePath) => {
  try {
    await shell.trashItem(filePath);
    return "trashed";
  } catch (err) {
    throw new Error("Failed to trash: " + err.message);
  }
});

ipcMain.handle("path:get", (e, name) => app.getPath(name));
ipcMain.handle("path:list", () => ({
  home: app.getPath("home"),
  appData: app.getPath("appData"),
  userData: app.getPath("userData"),
  documents: app.getPath("documents"),
  downloads: app.getPath("downloads"),
  desktop: app.getPath("desktop"),
  temp: app.getPath("temp"),
  exe: app.getPath("exe"),
}));
