// جلسه ۱۳ — Preload با ساختار ماژولار
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  getLogs: () => ipcRenderer.invoke("get-logs"),
  getAppPath: () => ipcRenderer.invoke("get-app-path"),
  send: (channel, data) => ipcRenderer.send(channel, data),
  on: (channel, callback) => {
    ipcRenderer.on(channel, (event, ...args) => callback(...args));
  },
});
