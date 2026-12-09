const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  openRemote: (url) => ipcRenderer.invoke("remote:open", url),
});
