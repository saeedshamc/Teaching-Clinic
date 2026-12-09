const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  getFuses: () => ipcRenderer.invoke("fuses:info"),
});
