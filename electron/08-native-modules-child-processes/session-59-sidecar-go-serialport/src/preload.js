const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("go", {
  echo: (value) => ipcRenderer.invoke("go:echo", value),
  stats: (values) => ipcRenderer.invoke("go:stats", values),
  serialList: () => ipcRenderer.invoke("go:serial-list"),
  status: () => ipcRenderer.invoke("go:status"),
});

contextBridge.exposeInMainWorld("serial", {
  list: () => ipcRenderer.invoke("serial:list"),
  read: (portPath, opts) => ipcRenderer.invoke("serial:read", portPath, opts),
  transact: (portPath, data, opts) => ipcRenderer.invoke("serial:transact", portPath, data, opts),
});
