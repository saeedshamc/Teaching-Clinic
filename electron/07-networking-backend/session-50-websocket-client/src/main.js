const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const WebSocket = require("ws");

let win;
let ws = null;
let wsUrl = null;
let reconnectTimer = null;
let reconnectAttempts = 0;
const MAX_RECONNECT = 10;

function connect(url) {
  wsUrl = url;
  if (ws) ws.close();

  ws = new WebSocket(url);

  ws.on("open", () => {
    reconnectAttempts = 0;
    console.log("[ws] Connected to", url);
    win?.webContents.send("ws:status", { status: "connected", url });
  });

  ws.on("message", (data) => {
    try {
      const msg = JSON.parse(data.toString());
      win?.webContents.send("ws:message", msg);
    } catch {
      win?.webContents.send("ws:message", { type: "text", data: data.toString() });
    }
  });

  ws.on("close", () => {
    console.log("[ws] Disconnected");
    win?.webContents.send("ws:status", { status: "disconnected", url });
    scheduleReconnect();
  });

  ws.on("error", (err) => {
    console.error("[ws] Error:", err.message);
    win?.webContents.send("ws:status", { status: "error", error: err.message });
  });
}

function scheduleReconnect() {
  if (reconnectAttempts >= MAX_RECONNECT || !wsUrl) return;
  reconnectAttempts++;
  const delay = Math.min(1000 * Math.pow(2, reconnectAttempts), 30000);
  console.log(`[ws] Reconnecting in ${delay}ms (attempt ${reconnectAttempts})`);
  reconnectTimer = setTimeout(() => connect(wsUrl), delay);
}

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
app.on("window-all-closed", () => { ws?.close(); clearTimeout(reconnectTimer); process.platform !== "darwin" && app.quit(); });

ipcMain.handle("ws:connect", (e, url) => { connect(url); return "connecting"; });
ipcMain.handle("ws:disconnect", () => { wsUrl = null; ws?.close(); return "disconnected"; });
ipcMain.handle("ws:send", (e, data) => {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(typeof data === "string" ? data : JSON.stringify(data));
    return "sent";
  }
  return "not connected";
});
ipcMain.handle("ws:status", () => ({
  connected: ws?.readyState === WebSocket.OPEN,
  url: wsUrl,
  attempts: reconnectAttempts,
}));
