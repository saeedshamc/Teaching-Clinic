const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("menu", {
  refresh: () => ipcRenderer.invoke("menu:refresh"),
  onSave: (cb) => ipcRenderer.on("menu:save", () => cb()),
});
