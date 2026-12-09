const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("ws", {
  connect: (url) => ipcRenderer.invoke("ws:connect", url),
  disconnect: () => ipcRenderer.invoke("ws:disconnect"),
  send: (data) => ipcRenderer.invoke("ws:send", data),
  status: () => ipcRenderer.invoke("ws:status"),
  onMessage: (cb) => ipcRenderer.on("ws:message", (e, d) => cb(d)),
  onStatus: (cb) => ipcRenderer.on("ws:status", (e, d) => cb(d)),
});
