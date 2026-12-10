const { contextBridge, ipcRenderer } = require("electron");

// Expose only specific functions via contextBridge
contextBridge.exposeInMainWorld("api", {
  getAppName: () => ipcRenderer.invoke("app:get-name"),
  getAppVersion: () => ipcRenderer.invoke("app:get-version"),
});
