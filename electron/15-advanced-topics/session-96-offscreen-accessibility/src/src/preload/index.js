const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  captureScreenshot: () => ipcRenderer.invoke("capture:screenshot"),
  capturePDF: () => ipcRenderer.invoke("capture:pdf"),
});
