const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 800, height: 550,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html");
  win.webContents.openDevTools();
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("greet", (e, name) => `سلام ${name}!`);
ipcMain.handle("get-env", () => process.platform);
