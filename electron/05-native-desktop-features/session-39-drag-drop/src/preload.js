const { contextBridge, ipcRenderer, webUtils } = require("electron");

contextBridge.exposeInMainWorld("files", {
  getPathForFile: (file) => webUtils.getPathForFile(file),
  startDrag: (path) => ipcRenderer.send("drag:start", path),
  notifyDropped: (paths) => ipcRenderer.send("file:dropped", paths),
  onDropped: (cb) => ipcRenderer.on("files:updated", (e, d) => cb(d)),
  list: () => ipcRenderer.invoke("files:list"),
  clear: () => ipcRenderer.invoke("files:clear"),
  open: (p) => ipcRenderer.invoke("files:open", p),
  show: (p) => ipcRenderer.invoke("files:show", p),
});
