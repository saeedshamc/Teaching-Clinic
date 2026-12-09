// Minimal, audited preload: exposes only what the UI needs.
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  // App info
  getInfo: () => ipcRenderer.invoke("app:info"),

  // Notes (example domain)
  listNotes: () => ipcRenderer.invoke("notes:list"),
  addNote: (title) => {
    if (typeof title !== "string" || title.length > 200) {
      return Promise.reject(new Error("invalid title"));
    }
    return ipcRenderer.invoke("notes:add", { title });
  },
  deleteNote: (id) => {
    if (typeof id !== "string") return Promise.reject(new Error("invalid id"));
    return ipcRenderer.invoke("notes:delete", id);
  },

  // System theme
  getTheme: () => ipcRenderer.invoke("theme:get"),
  onThemeChanged: (cb) => {
    const l = (_e, theme) => cb(theme);
    ipcRenderer.on("theme:changed", l);
    return () => ipcRenderer.removeListener("theme:changed", l);
  },
});
