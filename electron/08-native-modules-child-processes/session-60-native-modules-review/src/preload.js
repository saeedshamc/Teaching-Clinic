const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("monitor", {
  sysInfo: () => ipcRenderer.invoke("sys:info"),
  hashFile: (filePath) => ipcRenderer.invoke("worker:hash", filePath),
  cancelHash: (id) => ipcRenderer.invoke("worker:cancel", id),
  analyzeLog: (filePath) => ipcRenderer.invoke("util:analyze", filePath),
  onHashProgress: (cb) => {
    const listener = (_e, data) => cb(data);
    ipcRenderer.on("worker:progress", listener);
    return () => ipcRenderer.removeListener("worker:progress", listener);
  },
});
