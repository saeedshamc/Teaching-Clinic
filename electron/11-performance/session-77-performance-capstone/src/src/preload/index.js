const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  runBenchmark: () => ipcRenderer.invoke("bench:run"),
  getStartupTime: () => ipcRenderer.invoke("app:get-startup-time"),
  onStartupTime: (cb) => ipcRenderer.on("app:startup-time", (_, t) => cb(t)),
});
