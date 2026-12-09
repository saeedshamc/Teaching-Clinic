const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("finance", {
  list: (filters) => ipcRenderer.invoke("tx:list", filters),
  add: (tx) => ipcRenderer.invoke("tx:add", tx),
  del: (id) => ipcRenderer.invoke("tx:delete", id),
  summary: () => ipcRenderer.invoke("tx:summary"),
  getSettings: (key) => ipcRenderer.invoke("settings:get", key),
  setSettings: (key, value) => ipcRenderer.invoke("settings:set", key, value),
  exportJson: () => ipcRenderer.invoke("export:json"),
});
