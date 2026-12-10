const { contextBridge, ipcRenderer } = require("electron");

// Only expose specific functions — no direct module access
contextBridge.exposeInMainWorld("api", {
  showOpenDialog: () => ipcRenderer.invoke("dialog:open"),
  getAppInfo: () => ipcRenderer.invoke("app:info"),
});
