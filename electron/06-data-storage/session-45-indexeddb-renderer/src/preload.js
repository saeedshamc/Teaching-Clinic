// Preload — IndexedDB در renderer کار می‌کند، نیازی به IPC نیست
const { contextBridge } = require("electron");
contextBridge.exposeInMainWorld("dbInfo", {
  isSupported: () => typeof indexedDB !== "undefined",
});
