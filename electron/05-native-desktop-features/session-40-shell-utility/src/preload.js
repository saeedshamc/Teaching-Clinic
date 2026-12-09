const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("shell", {
  openUrl: (url) => ipcRenderer.invoke("shell:open-url", url),
  openPath: (p) => ipcRenderer.invoke("shell:open-path", p),
  showItem: (p) => ipcRenderer.invoke("shell:show-item", p),
  beep: () => ipcRenderer.invoke("shell:beep"),
  trash: (p) => ipcRenderer.invoke("shell:trash", p),
  getPath: (name) => ipcRenderer.invoke("path:get", name),
  listPaths: () => ipcRenderer.invoke("path:list"),
});
