const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("windowAPI", {
  minimize: () => ipcRenderer.invoke("window-minimize"),
  maximize: () => ipcRenderer.invoke("window-maximize"),
  close: () => ipcRenderer.invoke("window-close"),
  fullscreen: () => ipcRenderer.invoke("window-fullscreen"),
  devtools: () => ipcRenderer.invoke("window-devtools"),
  createModal: () => ipcRenderer.invoke("create-modal"),
  createSecond: () => ipcRenderer.invoke("create-second"),
  getWindowCount: () => ipcRenderer.invoke("get-window-count"),
  executeJS: (code) => ipcRenderer.invoke("execute-js", code),
  getWindowState: () => ipcRenderer.invoke("get-window-state"),
});
