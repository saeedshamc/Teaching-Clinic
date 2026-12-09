const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("api", {
  get: (url) => ipcRenderer.invoke("net:get", url),
  post: (url, body) => ipcRenderer.invoke("net:post", url, body),
  joke: () => ipcRenderer.invoke("demo:joke"),
});
