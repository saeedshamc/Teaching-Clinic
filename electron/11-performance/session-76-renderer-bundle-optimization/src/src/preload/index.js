const { contextBridge } = require("electron");
// Minimal preload — no exposed APIs needed for this demo
contextBridge.exposeInMainWorld("api", {});
