const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("mainAPI", {
  getCurrentPage: () => ipcRenderer.invoke("nav:get-current"),
});
