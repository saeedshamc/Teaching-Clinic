// جلسه ۱۰ — Preload Script
// این فایل بین Main و Renderer اجرا می‌شود
// با contextIsolation: true، اینجا تنها جایی است که می‌توانید
// APIهای Electron را به Renderer expose کنید

const { contextBridge, ipcRenderer } = require("electron");

//Expose کردن API امن به Renderer
contextBridge.exposeInMainWorld("electronAPI", {
  // synchronous IPC (با event.returnValue)
  getAppInfo: () => ipcRenderer.sendSync("get-app-info"),

  // async IPC (با invoke/handle)
  getSystemInfo: () => ipcRenderer.invoke("get-system-info"),

  // generic send
  send: (channel, data) => ipcRenderer.send(channel, data),

  // generic receive
  on: (channel, callback) => {
    ipcRenderer.on(channel, (event, ...args) => callback(...args));
  },

  // remove listener
  removeListener: (channel, callback) => {
    ipcRenderer.removeListener(channel, callback);
  },
});

// همچنین می‌توانید متغیرهای محیطی را expose کنید
contextBridge.exposeInMainWorld("env", {
  platform: process.platform,
  version: process.versions.electron,
  nodeVersion: process.versions.node,
  chromeVersion: process.versions.chrome,
});
