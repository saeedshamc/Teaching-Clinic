const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("app", {
  getTheme: () => ipcRenderer.invoke("app:theme"),
});
