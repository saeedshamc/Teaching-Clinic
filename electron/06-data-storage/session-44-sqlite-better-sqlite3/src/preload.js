const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("db", {
  list: () => ipcRenderer.invoke("db:list"),
  get: (id) => ipcRenderer.invoke("db:get", id),
  insert: (c) => ipcRenderer.invoke("db:insert", c),
  update: (c) => ipcRenderer.invoke("db:update", c),
  del: (id) => ipcRenderer.invoke("db:delete", id),
  search: (q) => ipcRenderer.invoke("db:search", q),
  count: () => ipcRenderer.invoke("db:count"),
});
