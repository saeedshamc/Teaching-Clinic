const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("nav", {
  navigateTo: (url) => ipcRenderer.invoke("navigate-to", url),
  goBack: () => ipcRenderer.invoke("go-back"),
  goForward: () => ipcRenderer.invoke("go-forward"),
  reload: () => ipcRenderer.invoke("reload"),
  getUrl: () => ipcRenderer.invoke("get-url"),
  getTitle: () => ipcRenderer.invoke("get-title"),
});
