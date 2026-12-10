const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  perf: {
    timings: () => ipcRenderer.invoke("perf:timings"),
    mark: (name) => ipcRenderer.invoke("perf:mark", name),
  },
});
