# پاسخ تمرین‌های جلسه ۱۳

## آسان

### ۱
```json
"main": "dist/main/index.js"
```

### ۲
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

## متوسط

### ۳
```js
// src/main/logger.js
class Logger {
  constructor() { this.logs = []; }
  info(msg, ...args) { /* ... */ }
  warn(msg, ...args) { /* ... */ }
  error(msg, ...args) { /* ... */ }
  getLogs() { return this.logs; }
}
module.exports = { Logger };
```

```js
// src/main/index.js
const { Logger } = require("./logger");
const logger = new Logger();
```

### ۴
```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Main",
      "type": "node",
      "request": "launch",
      "cwd": "${workspaceFolder}",
      "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron",
      "args": ["."],
      "console": "integratedTerminal"
    }
  ]
}
```

## سخت

### ۵
```json
{
  "compilerOptions": {
    "sourceMap": true,
    "inlineSources": true
  }
}
```

### ۶
```
src/main/
├── index.js      # entry point
├── window.js     # window management
├── ipc.js        # IPC handlers
└── services/
    ├── database.js
    └── api.js
```
