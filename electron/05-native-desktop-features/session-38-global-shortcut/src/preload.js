const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("shortcut", {
  list: () => ipcRenderer.invoke("shortcut:list"),
  register: (acc, action) => ipcRenderer.invoke("shortcut:register", acc, action),
  unregister: (acc) => ipcRenderer.invoke("shortcut:unregister", acc),
  onTriggered: (cb) => ipcRenderer.on("shortcut:triggered", (e, d) => cb(d)),
});
