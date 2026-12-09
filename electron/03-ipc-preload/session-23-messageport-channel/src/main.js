const { app, BrowserWindow, ipcMain, MessageChannelMain } = require("electron");
const path = require("path");

let win;
let port1 = null;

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

  // وقتی renderer آماده شد، port را transfer کن
  ipcMain.on("request-port", (event) => {
    const { port1: p1, port2: p2 } = new MessageChannelMain();
    port1 = p1;

    port1.on("message", (e) => {
      console.log("[port] from renderer:", e.data);
      // echo back با prefix
      port1.postMessage({ echo: e.data, ts: Date.now() });
    });

    // port2 را به همان فرستنده transfer کن
    event.sender.postMessage("port", null, [p2]);
  });
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

// نمونهٔ استفادهٔ مستقیم از port (بدون IPC)
ipcMain.handle("port-status", () => ({ connected: !!port1 }));
