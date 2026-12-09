const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("multi", {
  createWindow: (p) => ipcRenderer.invoke("create-window", p),
  closeWindow: (id) => ipcRenderer.invoke("close-window", id),
  listWindows: () => ipcRenderer.invoke("list-windows"),
  broadcast: (ch, d) => ipcRenderer.invoke("broadcast", ch, d),
  getPartitionInfo: (p) => ipcRenderer.invoke("get-partition-info", p),
  onMessage: (cb) => ipcRenderer.on("msg", (e, d) => cb(d)),
});
