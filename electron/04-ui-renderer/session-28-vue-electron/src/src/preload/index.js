const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("tasks", {
  list: () => ipcRenderer.invoke("tasks:list"),
  add: (title) => ipcRenderer.invoke("tasks:add", title),
  toggle: (id) => ipcRenderer.invoke("tasks:toggle", id),
  del: (id) => ipcRenderer.invoke("tasks:delete", id),
});
