const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("secrets", {
  list: () => ipcRenderer.invoke("secrets:list"),
  get: (name) => ipcRenderer.invoke("secrets:get", name),
  set: (name, value) => ipcRenderer.invoke("secrets:set", name, value),
  del: (name) => ipcRenderer.invoke("secrets:delete", name),
  export: () => ipcRenderer.invoke("secrets:export"),
  isEncrypted: () => ipcRenderer.invoke("encryption:status"),
});
