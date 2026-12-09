const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("utility", {
  create: () => ipcRenderer.invoke("utility:create"),
  process: (id, data) => ipcRenderer.invoke("utility:process", id, data),
  ping: (id) => ipcRenderer.invoke("utility:ping", id),
  kill: (id) => ipcRenderer.invoke("utility:kill", id),
  list: () => ipcRenderer.invoke("utility:list"),
  onMessage: (cb) => ipcRenderer.on("utility:message", (e, d) => cb(d)),
  onExit: (cb) => ipcRenderer.on("utility:exit", (e, d) => cb(d)),
});
