const { app, BrowserWindow, clipboard, ipcMain, nativeImage } = require("electron");
const path = require("path");

let win;

app.whenReady().then(() => {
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
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

// Clipboard operations
ipcMain.handle("clip:write-text", (e, text) => {
  clipboard.writeText(text);
  return "written";
});
ipcMain.handle("clip:read-text", () => clipboard.readText());
ipcMain.handle("clip:write-html", (e, html) => {
  clipboard.writeHTML(html);
  return "written";
});
ipcMain.handle("clip:read-html", () => clipboard.readHTML());
ipcMain.handle("clip:formats", () => clipboard.availableFormats());
ipcMain.handle("clip:has-text", () => clipboard.has("text"));
ipcMain.handle("clip:has-image", () => clipboard.has("image"));

// Paste detection — poll clipboard every 500ms
let lastText = "";
setInterval(() => {
  const current = clipboard.readText();
  if (current !== lastText && current.trim()) {
    lastText = current;
    if (win && !win.isDestroyed()) {
      win.webContents.send("clip:changed", { text: current, ts: Date.now() });
    }
  }
}, 500);
