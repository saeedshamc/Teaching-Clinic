const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  getAsarInfo: () => ipcRenderer.invoke("asar:info"),
});
