const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("clip", {
  writeText: (t) => ipcRenderer.invoke("clip:write-text", t),
  readText: () => ipcRenderer.invoke("clip:read-text"),
  writeHTML: (h) => ipcRenderer.invoke("clip:write-html", h),
  readHTML: () => ipcRenderer.invoke("clip:read-html"),
  formats: () => ipcRenderer.invoke("clip:formats"),
  hasText: () => ipcRenderer.invoke("clip:has-text"),
  hasImage: () => ipcRenderer.invoke("clip:has-image"),
  onChange: (cb) => ipcRenderer.on("clip:changed", (e, d) => cb(d)),
});
