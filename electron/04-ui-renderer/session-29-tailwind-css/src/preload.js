const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("app", {
  getTheme: () => ipcRenderer.invoke("app:theme"),
  setTheme: (t) => ipcRenderer.invoke("app:set-theme", t),
});
