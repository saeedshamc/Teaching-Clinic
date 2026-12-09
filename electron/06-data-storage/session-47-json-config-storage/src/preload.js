const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("config", {
  get: (key) => ipcRenderer.invoke("config:get", key),
  set: (key, value) => ipcRenderer.invoke("config:set", key, value),
  reset: () => ipcRenderer.invoke("config:reset"),
  path: () => ipcRenderer.invoke("config:path"),
});
