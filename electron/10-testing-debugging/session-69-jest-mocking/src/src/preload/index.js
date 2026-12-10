const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  calc: {
    add: (a, b) => ipcRenderer.invoke("calc:add", a, b),
    multiply: (a, b) => ipcRenderer.invoke("calc:multiply", a, b),
  },
  config: {
    read: (p) => ipcRenderer.invoke("config:read", p),
    write: (p, data) => ipcRenderer.invoke("config:write", p, data),
  },
});
