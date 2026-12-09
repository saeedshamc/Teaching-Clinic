const { contextBridge, ipcRenderer } = require("electron");
const { Channels } = require("./shared/ipc-contract");

contextBridge.exposeInMainWorld("users", {
  list: () => ipcRenderer.invoke(Channels.USER_LIST),
  get: (id) => ipcRenderer.invoke(Channels.USER_GET, id),
  save: (data) => ipcRenderer.invoke(Channels.USER_SAVE, data),
  del: (id) => ipcRenderer.invoke(Channels.USER_DELETE, id),
});
