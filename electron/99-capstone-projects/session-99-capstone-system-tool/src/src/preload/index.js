const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("systemMonitor", {
  // Stats
  getStats: () => ipcRenderer.invoke("stats:get"),
  onStatsUpdate: (callback) => {
    ipcRenderer.on("stats:update", (event, data) => callback(data));
  },

  // Processes
  listProcesses: () => ipcRenderer.invoke("processes:list"),
  killProcess: (pid) => ipcRenderer.invoke("processes:kill", pid),

  // Alerts
  getAlertConfig: () => ipcRenderer.invoke("alerts:get"),
  setAlertConfig: (type, config) => ipcRenderer.invoke("alerts:config", type, config),

  // Export
  exportReport: () => ipcRenderer.invoke("export:report"),
});
