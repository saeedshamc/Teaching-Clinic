const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("contact", {
  submit: (data) => ipcRenderer.send("contact:submit", data),
  list: () => ipcRenderer.send("contact:list"),
  init: () => ipcRenderer.send("app:init"),
  onResult: (cb) => ipcRenderer.on("contact:result", (e, d) => cb(d)),
  onList: (cb) => ipcRenderer.on("contact:list-response", (e, d) => cb(d)),
  onInitDone: (cb) => ipcRenderer.on("app:init-done", (e, d) => cb(d)),
});
