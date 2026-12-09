const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("sidecar", {
  ping: () => ipcRenderer.invoke("sidecar:ping"),
  process: (record) => ipcRenderer.invoke("sidecar:process", record),
  batch: (records) => ipcRenderer.invoke("sidecar:batch", records),
  status: () => ipcRenderer.invoke("sidecar:status"),
});
