const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  // Notes CRUD
  listNotes: () => ipcRenderer.invoke("notes:list"),
  getNote: (id) => ipcRenderer.invoke("notes:get", id),
  createNote: (data) => ipcRenderer.invoke("notes:create", data),
  updateNote: (id, data) => ipcRenderer.invoke("notes:update", id, data),
  deleteNote: (id) => ipcRenderer.invoke("notes:delete", id),
  searchNotes: (query) => ipcRenderer.invoke("notes:search", query),

  // Import/Export
  exportNotes: () => ipcRenderer.invoke("notes:export"),
  importNotes: (json) => ipcRenderer.invoke("notes:import", json),
  exportToFile: () => ipcRenderer.invoke("notes:export-file"),
  importFromFile: () => ipcRenderer.invoke("notes:import-file"),
  openNotesFolder: () => ipcRenderer.invoke("notes:open-folder"),
});
