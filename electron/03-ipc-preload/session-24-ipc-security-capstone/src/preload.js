const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("secure", {
  listNotes: () => ipcRenderer.invoke("note:list"),
  addNote: (text) => ipcRenderer.invoke("note:add", text),
  deleteNote: (id) => ipcRenderer.invoke("note:delete", id),
  getAudit: () => ipcRenderer.invoke("audit:log"),
});
