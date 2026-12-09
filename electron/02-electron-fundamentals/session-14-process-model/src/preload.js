const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("processAPI", {
  getProcessInfo: () => ipcRenderer.invoke("get-process-info"),
  startUtility: () => ipcRenderer.invoke("start-utility"),
  stopUtility: () => ipcRenderer.invoke("stop-utility"),
  sendToUtility: (data) => ipcRenderer.invoke("send-to-utility", data),
  crashRenderer: () => ipcRenderer.invoke("crash-renderer"),
  onUtilityResult: (callback) => {
    ipcRenderer.on("utility-result", (event, data) => callback(data));
  },
});
