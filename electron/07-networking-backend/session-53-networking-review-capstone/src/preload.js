const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("tasks", {
  list: () => ipcRenderer.invoke("tasks:list"),
  add: (title, priority) => ipcRenderer.invoke("tasks:add", title, priority),
  toggle: (id) => ipcRenderer.invoke("tasks:toggle", id),
  del: (id) => ipcRenderer.invoke("tasks:delete", id),
  getPort: () => ipcRenderer.invoke("server:port"),
  onUpdate: (cb) => ipcRenderer.on("ws:message", (e, d) => cb(d)),
});
