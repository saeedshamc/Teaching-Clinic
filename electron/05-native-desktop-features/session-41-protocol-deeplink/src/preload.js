const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("deeplink", {
  onReceived: (cb) => ipcRenderer.on("deeplink:received", (e, d) => cb(d)),
  getPending: () => ipcRenderer.invoke("deeplink:pending"),
});
