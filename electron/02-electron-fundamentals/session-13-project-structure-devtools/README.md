# جلسه ۱۳ — ساختار پروژه و DevTools

## اهداف یادگیری
- ساختار استاندارد پروژه Electron
- TypeScript setup با Electron
- DevTools برای Main و Renderer
- `--inspect` برای دیباگ Main
- VS Code launch configurations
- Source maps
- Logging strategy

## پیش‌نیازها
- جلسه ۱۲: چرخه‌ی عمر app

## مدت زمان پیشنهادی
۶۰–۷۵ دقیقه

## ساختار پروژه استاندارد

```
my-app/
├── package.json
├── tsconfig.json           # TypeScript config
├── forge.config.js         # Electron Forge config
├── .gitignore
├── src/
│   ├── main/               # Main Process
│   │   ├── index.ts        # entry point
│   │   ├── window.ts       # window management
│   │   ├── ipc.ts          # IPC handlers
│   │   └── services/       # business logic
│   ├── preload/            # Preload scripts
│   │   ├── index.ts        # main preload
│   │   └── api.ts          # exposed API
│   └── renderer/           # Renderer Process
│       ├── index.html
│       ├── main.tsx        # React/Vue entry
│       ├── App.tsx
│       └── components/
├── assets/                 # images, icons
├── build/                  # build resources
└── dist/                   # build output (gitignored)
```

## TypeScript در Electron

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "declaration": true,
    "sourceMap": true
  },
  "include": ["src"]
}
```

### package.json برای TypeScript

```json
{
  "name": "my-electron-app",
  "version": "1.0.0",
  "main": "dist/main/index.js",
  "scripts": {
    "dev": "electron-forge start",
    "build": "tsc && electron-forge package",
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "electron": "^33.4.0",
    "typescript": "^5.7.0",
    "@electron-forge/cli": "^7.8.0"
  }
}
```

## DevTools

### Renderer DevTools

```js
// باز کردن خودکار در development
if (process.env.NODE_ENV === "development") {
  mainWindow.webContents.openDevTools();
}

// toggle با shortcut
mainWindow.webContents.on("before-input-event", (event, input) => {
  if (input.control && input.shift && input.key === "I") {
    mainWindow.webContents.toggleDevTools();
  }
});
```

### Main Process Debugging

```bash
# اجرای Electron با inspector
electron . --inspect=9229

# یا در package.json
"scripts": {
  "debug": "electron . --inspect=9229"
}
```

سپس در Chrome: `chrome://inspect` → Open dedicated DevTools

### VS Code Launch Configuration

`.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Main Process",
      "type": "node",
      "request": "launch",
      "cwd": "${workspaceFolder}",
      "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron",
      "windows": {
        "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron.cmd"
      },
      "args": ["."],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    },
    {
      "name": "Debug Renderer",
      "type": "chrome",
      "request": "attach",
      "port": 9222,
      "url": "http://localhost:3000"
    }
  ]
}
```

## Source Maps

```ts
// tsconfig.json
{
  "compilerOptions": {
    "sourceMap": true,
    "inlineSources": true
  }
}
```

در DevTools، stack traceها به TypeScript source اشاره می‌کنند.

## Logging Strategy

```ts
// src/main/logger.ts
import { app } from "electron";
import path from "path";
import fs from "fs";

class Logger {
  private logFile: string;

  constructor() {
    const logDir = app.getPath("logs");
    this.logFile = path.join(logDir, "app.log");
  }

  info(message: string, ...args: any[]) {
    this.write("INFO", message, args);
  }

  warn(message: string, ...args: any[]) {
    this.write("WARN", message, args);
  }

  error(message: string, ...args: any[]) {
    this.write("ERROR", message, args);
  }

  private write(level: string, message: string, args: any[]) {
    const timestamp = new Date().toISOString();
    const line = `[${timestamp}] [${level}] ${message} ${args.join(" ")}`;
    console.log(line);
    fs.appendFileSync(this.logFile, line + "\n");
  }
}

export const logger = new Logger();
```

## کد جلسه

`src/` — پروژه TypeScript با ساختار استاندارد
`src/main/index.ts` — Main Process
`src/preload/index.ts` — Preload
`src/renderer/` — Renderer

```bash
cd src
npm install
npm run dev
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `Cannot find module` | path اشتباه در tsconfig | `paths` را چک کنید |
| `__dirname is not defined` | ESM | `import.meta.dirname` یا `fileURLToPath` |
| Source maps کار نمی‌کنند | `sourceMap` false | در tsconfig فعال کنید |
| DevTools باز نمی‌شود | `openDevTools` در production | فقط در development |

## جمع‌بندی

- ساختار `src/main`، `src/preload`، `src/renderer`
- TypeScript برای type safety
- `--inspect` برای Main Process debugging
- VS Code launch.json برای F5 debugging
- Source maps برای stack trace تمیز
- جلسه بعد: Process Model
