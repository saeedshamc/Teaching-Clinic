const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("dialog", {
  alert: (opts) => ipcRenderer.invoke("dialog:alert", opts),
  confirm: (msg) => ipcRenderer.invoke("dialog:confirm", msg),
  open: (opts) => ipcRenderer.invoke("dialog:open", opts),
  save: (opts) => ipcRenderer.invoke("dialog:save", opts),
  readFile: (path) => ipcRenderer.invoke("file:read", path),
  writeFile: (path, content) => ipcRenderer.invoke("file:write", path, content),
});
