// preload — فقط در محیط isolated اجرا می‌شود
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  greet: (name) => ipcRenderer.invoke("greet", name),
  getEnv: () => ipcRenderer.invoke("get-env"),
  onCounter: (cb) => ipcRenderer.on("counter", (e, n) => cb(n)),
});
