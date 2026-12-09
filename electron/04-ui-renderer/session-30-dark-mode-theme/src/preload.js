const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("theme", {
  get: () => ipcRenderer.invoke("theme:get"),
  set: (mode) => ipcRenderer.invoke("theme:set", mode),
  setAccent: (color) => ipcRenderer.invoke("accent:set", color),
  onUpdate: (cb) => ipcRenderer.on("theme:updated", (e, dark) => cb(dark)),
});
