const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  calc: { add: (a, b) => ipcRenderer.invoke("calc:add", a, b) },
  notes: {
    list: () => ipcRenderer.invoke("notes:list"),
    add: (t) => ipcRenderer.invoke("notes:add", t),
    delete: (id) => ipcRenderer.invoke("notes:delete", id),
  },
});
