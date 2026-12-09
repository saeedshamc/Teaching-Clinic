const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("lifecycle", {
  getDeepLinkInfo: () => ipcRenderer.invoke("get-deep-link-info"),
  onDeepLink: (callback) => {
    ipcRenderer.on("deep-link", (event, data) => callback(data));
  },
});
