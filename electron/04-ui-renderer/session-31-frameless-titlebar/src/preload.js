const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("win", {
  minimize: () => ipcRenderer.send("win:minimize"),
  maximize: () => ipcRenderer.send("win:maximize"),
  close: () => ipcRenderer.send("win:close"),
  isMaximized: () => ipcRenderer.invoke("win:is-maximized"),
  onMaximized: (cb) => ipcRenderer.on("win:maximized", (e, v) => cb(v)),
});
