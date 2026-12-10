const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  checkUpdate: () => ipcRenderer.invoke("update:check"),
  downloadUpdate: () => ipcRenderer.invoke("update:download"),
  installUpdate: () => ipcRenderer.invoke("update:install"),
  getUpdateStatus: () => ipcRenderer.invoke("update:status"),
  setChannel: (ch) => ipcRenderer.invoke("update:set-channel", ch),
  getChannel: () => ipcRenderer.invoke("update:get-channel"),
  onUpdateStatus: (cb) => ipcRenderer.on("update:status", (_, s) => cb(s)),
});
