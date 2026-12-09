# پاسخ پروژه جلسه ۱۴

## main.js — Process Manager
```js
const { app, BrowserWindow, utilityProcess } = require("electron");
const path = require("path");

class ProcessManager {
  constructor() {
    this.processes = new Map();
  }

  startWorker(name) {
    const worker = utilityProcess.fork(
      path.join(__dirname, "worker.js"),
      [],
      { env: { ELECTRON_RUN_AS_NODE: "1" } }
    );
    this.processes.set(name, worker);
    worker.on("message", (msg) => {
      console.log(`[${name}]`, msg);
    });
    return worker;
  }

  stopWorker(name) {
    this.processes.get(name)?.kill();
    this.processes.delete(name);
  }

  send(name, data) {
    this.processes.get(name)?.postMessage(data);
  }
}

const pm = new ProcessManager();

app.whenReady().then(() => {
  const win = new BrowserWindow({
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile("index.html");
});
```

## worker.js
```js
const { parentPort } = require("worker_threads");
parentPort.on("message", (event) => {
  // پردازش
  parentPort.postMessage({ done: true });
});
```
