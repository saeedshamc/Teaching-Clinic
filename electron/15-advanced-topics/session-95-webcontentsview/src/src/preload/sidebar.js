const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("sidebarAPI", {
  navigate: (page) => ipcRenderer.send("nav:navigate", page),
});
