const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("worker", {
  create: () => ipcRenderer.invoke("worker:create"),
  compute: (id, data) => ipcRenderer.invoke("worker:compute", id, data),
  ping: (id) => ipcRenderer.invoke("worker:ping", id),
  terminate: (id) => ipcRenderer.invoke("worker:terminate", id),
  list: () => ipcRenderer.invoke("worker:list"),
  onMessage: (cb) => ipcRenderer.on("worker:message", (e, d) => cb(d)),
  onError: (cb) => ipcRenderer.on("worker:error", (e, d) => cb(d)),
  onExit: (cb) => ipcRenderer.on("worker:exit", (e, d) => cb(d)),
});
