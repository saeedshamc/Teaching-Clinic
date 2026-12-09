const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("notes", {
  list: () => ipcRenderer.invoke("notes:list"),
  add: (text) => ipcRenderer.invoke("notes:add", { text }),
  del: (id) => ipcRenderer.invoke("notes:delete", id),
  newWindow: () => ipcRenderer.invoke("notes:new-window"),
});
