const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("wm", {
  create: (id, opts) => ipcRenderer.invoke("win:create", id, opts),
  close: (id) => ipcRenderer.invoke("win:close", id),
  focus: (id) => ipcRenderer.invoke("win:focus", id),
  list: () => ipcRenderer.invoke("win:list"),
  broadcast: (ch, d) => ipcRenderer.invoke("win:broadcast", ch, d),
  sendTo: (id, ch, d) => ipcRenderer.invoke("win:send-to", id, ch, d),
  onMessage: (cb) => ipcRenderer.on("wm:message", (e, d) => cb(d)),
});
