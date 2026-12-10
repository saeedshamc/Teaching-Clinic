// LEGACY preload — exposes ipcRenderer directly
// DO NOT USE IN PRODUCTION

const { ipcRenderer } = require("electron");

// Expose raw ipcRenderer — renderer can send anything
window.ipcRenderer = ipcRenderer;
