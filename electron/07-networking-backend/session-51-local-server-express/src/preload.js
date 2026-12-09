const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("server", {
  getPort: () => ipcRenderer.invoke("server:port"),
  getKey: () => ipcRenderer.invoke("server:key"),
  onReady: (cb) => ipcRenderer.on("server:ready", (e, d) => cb(d)),
});
