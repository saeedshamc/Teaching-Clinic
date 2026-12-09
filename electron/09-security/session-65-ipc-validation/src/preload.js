const { contextBridge, ipcRenderer } = require("electron");

// Preload validation — fast feedback for the user
function validateTitle(title) {
  if (typeof title !== "string" || title.trim().length === 0 || title.length > 200) {
    throw new Error("title must be 1-200 characters");
  }
  return title.trim();
}

contextBridge.exposeInMainWorld("api", {
  addNote: (title, tags, priority) => {
    const clean = validateTitle(title);
    return ipcRenderer.invoke("notes:add", { title: clean, tags, priority });
  },
  listNotes: () => ipcRenderer.invoke("notes:list"),
  deleteNote: (id) => ipcRenderer.invoke("notes:delete", id),
  checkFile: (path) => ipcRenderer.invoke("file:check", path),
  getAuditLog: () => ipcRenderer.invoke("audit:list"),
});
