const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("chat", {
  send: (msg) => ipcRenderer.send("chat-message", msg),
  requestLogs: () => ipcRenderer.send("get-logs"),
  onBroadcast: (cb) => ipcRenderer.on("chat-broadcast", (e, d) => cb(d)),
  onLogs: (cb) => ipcRenderer.on("logs-response", (e, d) => cb(d)),
  onHeartbeat: (cb) => ipcRenderer.on("heartbeat", (e, d) => cb(d)),
});
