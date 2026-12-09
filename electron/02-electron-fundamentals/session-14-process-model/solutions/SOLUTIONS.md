# پاسخ تمرین‌های جلسه ۱۴

## آسان

### ۱
```js
// در هر فایل
console.log(`Type: ${process.type}, PID: ${process.pid}`);
```

### ۲
```js
console.log(`Main PID: ${process.pid}`);
// در utility.js
console.log(`Utility PID: ${process.pid}`);
```

## متوسط

### ۳
```js
app.on("render-process-gone", (event, webContents, details) => {
  if (details.reason === "crashed") {
    webContents.reload();
  }
});
```

### ۴
```js
// utility.js
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

parentPort.on("message", (event) => {
  if (event.data.action === "fib") {
    const result = fibonacci(event.data.n);
    parentPort.postMessage({ result });
  }
});
```

## سخت

### ۵
```js
class ProcessManager {
  constructor() {
    this.processes = new Map();
  }

  fork(name, scriptPath, options = {}) {
    const child = utilityProcess.fork(scriptPath, [], options);
    this.processes.set(name, child);
    child.on("exit", () => this.processes.delete(name));
    return child;
  }

  kill(name) {
    this.processes.get(name)?.kill();
    this.processes.delete(name);
  }

  send(name, data) {
    this.processes.get(name)?.postMessage(data);
  }
}
```

### ۶
```js
app.on("gpu-process-crashed", (event, killed) => {
  console.log("GPU crashed — disabling hardware acceleration");
  app.disableHardwareAcceleration();
  app.relaunch();
  app.exit(0);
});
```
