const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("calc", {
  add: (a, b) => ipcRenderer.invoke("calc:add", a, b),
  subtract: (a, b) => ipcRenderer.invoke("calc:subtract", a, b),
  multiply: (a, b) => ipcRenderer.invoke("calc:multiply", a, b),
  divide: (a, b) => ipcRenderer.invoke("calc:divide", a, b),
  power: (a, b) => ipcRenderer.invoke("calc:power", a, b),
  sqrt: (a) => ipcRenderer.invoke("calc:sqrt", a),
  slow: (a, b) => ipcRenderer.invoke("calc:slow", a, b),
});
