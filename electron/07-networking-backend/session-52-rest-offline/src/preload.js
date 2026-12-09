const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("notes", {
  list: () => ipcRenderer.invoke("notes:list"),
  add: (n) => ipcRenderer.invoke("notes:add", n),
  update: (id, u) => ipcRenderer.invoke("notes:update", id, u),
  del: (id) => ipcRenderer.invoke("notes:delete", id),
  sync: () => ipcRenderer.invoke("notes:sync"),
  isOnline: () => ipcRenderer.invoke("notes:online"),
  onSynced: (cb) => ipcRenderer.on("notes:synced", (e, d) => cb(d)),
});
