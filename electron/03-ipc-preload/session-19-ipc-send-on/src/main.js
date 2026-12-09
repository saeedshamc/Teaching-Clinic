const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let win;
const logs = [];

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 750, height: 550,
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

// renderer → main (fire-and-forget)
ipcMain.on("chat-message", (event, msg) => {
  const entry = { from: "renderer", text: msg, ts: Date.now() };
  logs.push(entry);
  console.log("[chat]", entry);
  // پاسخ به همهٔ پنجره‌ها
  for (const w of BrowserWindow.getAllWindows()) {
    w.webContents.send("chat-broadcast", entry);
  }
});

ipcMain.on("get-logs", (event) => {
  event.sender.send("logs-response", logs.slice(-20));
});

// main → renderer (push)
setInterval(() => {
  if (win && !win.isDestroyed()) {
    win.webContents.send("heartbeat", { time: Date.now() });
  }
}, 3000);
