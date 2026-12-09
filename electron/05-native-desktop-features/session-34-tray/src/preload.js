const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("tray", {
  show: () => ipcRenderer.invoke("tray:show"),
  hide: () => ipcRenderer.invoke("tray:hide"),
  quit: () => ipcRenderer.invoke("tray:quit"),
});
