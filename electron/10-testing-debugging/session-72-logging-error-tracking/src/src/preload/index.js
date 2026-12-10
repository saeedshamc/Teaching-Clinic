const { contextBridge, ipcRenderer } = require("electron");

// Forward console to main
const origLog = console.log;
const origWarn = console.warn;
const origError = console.error;

function forward(level, args) {
  try {
    ipcRenderer.send("log:renderer", {
      level,
      args: args.map(a => {
        if (a instanceof Error) return { name: a.name, message: a.message, stack: a.stack };
        return typeof a === "object" ? a : String(a);
      }),
    });
  } catch { /* ignore */ }
}

console.log = (...args) => { forward("info", args); origLog(...args); };
console.warn = (...args) => { forward("warn", args); origWarn(...args); };
console.error = (...args) => { forward("error", args); origError(...args); };

window.addEventListener("error", (e) => {
  ipcRenderer.send("log:renderer", {
    level: "error",
    args: [`Renderer error: ${e.message} at ${e.filename}:${e.lineno}`],
  });
});
window.addEventListener("unhandledrejection", (e) => {
  ipcRenderer.send("log:renderer", {
    level: "error",
    args: [`Unhandled rejection: ${e.reason}`],
  });
});

contextBridge.exposeInMainWorld("api", {
  logs: {
    list: (n) => ipcRenderer.invoke("logs:list", n),
    clear: () => ipcRenderer.invoke("logs:clear"),
    getPath: () => ipcRenderer.invoke("logs:path"),
    setLevel: (l) => ipcRenderer.invoke("logs:level", l),
  },
  test: {
    throwError: () => ipcRenderer.invoke("test:throw"),
    asyncError: () => ipcRenderer.invoke("test:async"),
    capture: (msg) => ipcRenderer.invoke("test:capture", msg),
  },
});
