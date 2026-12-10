// LEGACY — nodeIntegration + send/sendSync IPC
// DO NOT USE IN PRODUCTION

const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 600, height: 400,
    webPreferences: {
      nodeIntegration: true,   // UNSAFE
      contextIsolation: false, // UNSAFE
      preload: path.join(__dirname, "..", "preload-legacy.js"),
    },
  });

  win.loadFile(path.join(__dirname, "renderer.html"));
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// Legacy send/on pattern
ipcMain.on("get-app-name", (event) => {
  // One-way — no return value
  console.log("Got request for app name");
  event.sender.send("app-name", "Session92 Legacy");
});

// sendSync pattern — VERY BAD
ipcMain.on("get-app-version-sync", (event) => {
  event.returnValue = "1.0.0"; // sync return
});
