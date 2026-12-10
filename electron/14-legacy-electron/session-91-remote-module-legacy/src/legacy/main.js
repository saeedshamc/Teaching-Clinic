// LEGACY — DO NOT USE IN PRODUCTION
// This demonstrates the old @electron/remote pattern
// It's included for learning purposes only

const { app, BrowserWindow } = require("electron");
const path = require("path");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 600, height: 400,
    webPreferences: {
      nodeIntegration: true,  // REQUIRED for remote
      contextIsolation: false, // remote doesn't work with contextIsolation
      enableRemoteModule: true, // OLD — removed in Electron 14
    },
  });

  win.loadFile(path.join(__dirname, "renderer.html"));
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
