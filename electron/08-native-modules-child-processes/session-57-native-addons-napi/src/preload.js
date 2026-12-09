const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("native", {
  hello: () => ipcRenderer.invoke("native:hello"),
  add: (a, b) => ipcRenderer.invoke("native:add", a, b),
  fib: (n) => ipcRenderer.invoke("native:fib", n),
  square: (x) => ipcRenderer.invoke("native:square", x),
});
