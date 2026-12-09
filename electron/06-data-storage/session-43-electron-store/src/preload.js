const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("settings", {
  get: (key) => ipcRenderer.invoke("store:get", key),
  getAll: () => ipcRenderer.invoke("store:get-all"),
  set: (key, value) => ipcRenderer.invoke("store:set", key, value),
  delete: (key) => ipcRenderer.invoke("store:delete", key),
  reset: () => ipcRenderer.invoke("store:reset"),
  onChanged: (cb) => ipcRenderer.on("settings:changed", (e, d) => cb(d)),
});
