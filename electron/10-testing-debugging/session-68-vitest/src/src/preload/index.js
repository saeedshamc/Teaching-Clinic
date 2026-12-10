const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  calc: {
    add: (a, b) => ipcRenderer.invoke("calc:add", a, b),
    divide: (a, b) => ipcRenderer.invoke("calc:divide", a, b),
    format: (amount, currency) => ipcRenderer.invoke("calc:format", amount, currency),
  },
  notes: {
    list: () => ipcRenderer.invoke("notes:list"),
    add: (title, tags) => ipcRenderer.invoke("notes:add", title, tags),
    delete: (id) => ipcRenderer.invoke("notes:delete", id),
    byTag: (tag) => ipcRenderer.invoke("notes:byTag", tag),
  },
});
