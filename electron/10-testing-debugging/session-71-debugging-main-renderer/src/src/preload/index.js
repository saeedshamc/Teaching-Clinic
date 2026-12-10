const { contextBridge, ipcRenderer } = require("electron");

// Forward console.log to main process for centralized logging
const origLog = console.log;
const origWarn = console.warn;
const origError = console.error;

function forward(level, args) {
  const msg = args.map(a => {
    try { return typeof a === "object" ? JSON.stringify(a) : String(a); }
    catch { return String(a); }
  }).join(" ");
  ipcRenderer.send("log:renderer", `[${level}] ${msg}`);
}

console.log = (...args) => { forward("log", args); origLog(...args); };
console.warn = (...args) => { forward("warn", args); origWarn(...args); };
console.error = (...args) => { forward("error", args); origError(...args); };

// Global error handler in renderer
window.addEventListener("error", (e) => {
  ipcRenderer.send("log:renderer", `[error] ${e.message} at ${e.filename}:${e.lineno}`);
});
window.addEventListener("unhandledrejection", (e) => {
  ipcRenderer.send("log:renderer", `[unhandledrejection] ${e.reason}`);
});

contextBridge.exposeInMainWorld("api", {
  debug: {
    throwError: () => ipcRenderer.invoke("debug:throw"),
    asyncError: () => ipcRenderer.invoke("debug:async-error"),
    getState: () => ipcRenderer.invoke("debug:get-state"),
  },
});
