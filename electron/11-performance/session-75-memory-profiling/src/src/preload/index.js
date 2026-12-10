const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("mem", {
  snapshot: () => ipcRenderer.invoke("mem:snapshot"),
  gc: () => ipcRenderer.invoke("mem:gc"),
  processes: () => ipcRenderer.invoke("mem:processes"),
  renderer: () => ipcRenderer.invoke("mem:renderer"),
  onUpdate: (cb) => {
    const l = (_e, data) => cb(data);
    ipcRenderer.on("mem:update", l);
    return () => ipcRenderer.removeListener("mem:update", l);
  },
});
