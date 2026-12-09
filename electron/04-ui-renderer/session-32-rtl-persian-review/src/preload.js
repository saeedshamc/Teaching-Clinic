const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("app", {
  getStats: () => ipcRenderer.invoke("app:stats"),
});
