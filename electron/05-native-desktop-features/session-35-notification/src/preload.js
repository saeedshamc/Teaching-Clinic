const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("notify", {
  send: (title, body) => ipcRenderer.invoke("notify:send", title, body),
  isSupported: () => ipcRenderer.invoke("notify:supported"),
});
