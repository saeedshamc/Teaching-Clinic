const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("proc", {
  runNode: (path, args) => ipcRenderer.invoke("proc:run-node", path, args),
  exec: (cmd, args) => ipcRenderer.invoke("proc:exec", cmd, args),
  spawn: (cmd, args) => ipcRenderer.invoke("proc:spawn-stream", cmd, args),
  kill: (id) => ipcRenderer.invoke("proc:kill", id),
  onOutput: (cb) => ipcRenderer.on("proc:output", (e, d) => cb(d)),
  onClosed: (cb) => ipcRenderer.on("proc:closed", (e, d) => cb(d)),
});
