const { app, BrowserWindow, ipcMain, shell, dialog } = require("electron");
const path = require("path");
const fs = require("fs");

let win;
const droppedFiles = [];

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

// Drag file out of app
ipcMain.on("drag:start", (event, filePath) => {
  if (!fs.existsSync(filePath)) return;
  event.sender.startDrag({
    file: filePath,
    files: [filePath],
  });
});

// File dropped on window
ipcMain.on("file:dropped", (event, filePaths) => {
  for (const fp of filePaths) {
    const stat = fs.statSync(fp);
    droppedFiles.push({
      path: fp,
      name: path.basename(fp),
      size: stat.size,
      type: path.extname(fp).slice(1),
      ts: Date.now(),
    });
  }
  win.webContents.send("files:updated", droppedFiles);
});

ipcMain.handle("files:list", () => droppedFiles);
ipcMain.handle("files:clear", () => { droppedFiles.length = 0; return "cleared"; });
ipcMain.handle("files:open", (e, filePath) => shell.openPath(filePath));
ipcMain.handle("files:show", (e, filePath) => shell.showItemInFolder(filePath));
