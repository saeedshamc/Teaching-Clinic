const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("i18n", {
  t: (key, params) => ipcRenderer.invoke("i18n:translate", key, params),
  getLanguage: () => ipcRenderer.invoke("i18n:get-language"),
  getAll: () => ipcRenderer.invoke("i18n:get-all"),
  setLanguage: (lang) => ipcRenderer.invoke("i18n:set-language", lang),
});
