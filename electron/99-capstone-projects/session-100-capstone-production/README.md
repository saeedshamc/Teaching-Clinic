# جلسه ۱۰۰ — Capstone نهایی: اپ تولیدی با آپدیت خودکار

## اهداف یادگیری
- ترکیب همه‌ی مفاهیم دوره در یک اپ واقعی
- Auto-update با electron-updater
- GitHub Actions برای CI/CD
- Production-ready security
- Code signing و packaging
- Performance و testing

## پیش‌نیازها
- همه‌ی جلسات قبلی — این capstone نهایی است

## مدت زمان پیشنهادی
۱۲۰ دقیقه

## مشخصات اپ — TaskFlow Pro

یک اپ مدیریت تسک/پروژه‌ی کامل با:
- ✅ Multi-window (dashboard + editor + settings)
- ✅ SQLite برای داده‌ها
- ✅ Auto-update با electron-updater
- ✅ GitHub Actions CI/CD
- ✅ Code signing (اختیاری)
- ✅ Testing با Vitest + Playwright
- ✅ i18n (فارسی/انگلیسی)
- ✅ Dark mode
- ✅ System tray
- ✅ Keyboard shortcuts
- ✅ Export/Import

## معماری نهایی

```
src/
├── main/
│   ├── index.js           # app entry + window management
│   ├── services/
│   │   ├── database.js    # SQLite wrapper
│   │   ├── updater.js     # electron-updater
│   │   ├── sync.js        # cloud sync (optional)
│   │   └── notifications.js
│   ├── ipc/
│   │   ├── tasks.js       # task CRUD
│   │   ├── projects.js    # project management
│   │   └── settings.js    # app settings
│   └── utils/
│       ├── logger.js      # structured logging
│       └── validator.js   # input validation
├── preload/
│   ├── index.js           # contextBridge API
│   └── types.d.ts         # TypeScript types
├── renderer/
│   ├── index.html         # main window
│   ├── app.js             # vanilla JS or framework
│   ├── styles/
│   │   └── main.css
│   └── views/
│       ├── dashboard.html
│       ├── editor.html
│       └── settings.html
├── shared/
│   ├── constants.js       # IPC channel names
│   └── schemas.js         # validation schemas
├── tests/
│   ├── unit/              # Vitest tests
│   └── e2e/               # Playwright tests
└── scripts/
    ├── build.js           # build script
    └── release.js         # release script
```

## کد جلسه — نمونه‌های کلیدی

### Auto-update
```js
// main/services/updater.js
const { autoUpdater } = require("electron-updater");

autoUpdater.autoDownload = true;
autoUpdater.autoInstallOnAppQuit = true;

autoUpdater.on("update-available", (info) => {
  mainWindow.webContents.send("update:available", info);
});

autoUpdater.on("update-downloaded", (info) => {
  mainWindow.webContents.send("update:ready", info);
});

function checkForUpdates() {
  autoUpdater.checkForUpdatesAndNotify();
}
```

### IPC با validation
```js
// shared/schemas.js
const { z } = require("zod");

const TaskSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  dueDate: z.string().optional(),
});

// main/ipc/tasks.js
ipcMain.handle("task:create", async (event, data) => {
  const validated = TaskSchema.parse(data);
  return db.createTask(validated);
});
```

### Security checklist
- [x] contextIsolation: true
- [x] nodeIntegration: false
- [x] sandbox: true
- [x] CSP headers
- [x] IPC input validation
- [x] Rate limiting
- [x] Audit logging
- [x] Safe storage for secrets

## GitHub Actions

```yaml
name: Release
on:
  push:
    tags: ['v*']

jobs:
  build:
    strategy:
      matrix:
        os: [windows-latest, macos-latest, ubuntu-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: electron-builder/action@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

## Testing

```js
// tests/unit/tasks.test.js
import { describe, it, expect, vi } from "vitest";
import { TaskService } from "../../src/main/services/tasks";

describe("TaskService", () => {
  it("creates task with validation", async () => {
    const service = new TaskService(mockDb);
    const task = await service.create({ title: "Test" });
    expect(task.id).toBeDefined();
  });
});
```

## نکات Production
- Environment variables برای API keys
- Error boundaries در renderer
- Graceful shutdown
- Crash reporting (Sentry optional)
- Analytics (opt-in)
- Auto-backup database
- Migration system برای schema changes

## جمع‌بندی
این capstone همه‌ی مفاهیم دوره را پوشش می‌دهد:
- Electron fundamentals ✅
- IPC و security ✅
- UI و frameworks ✅
- Native features ✅
- Data storage ✅
- Networking ✅
- Testing و performance ✅
- Packaging و distribution ✅
- Auto-update و CI/CD ✅

**تبریک! شما ۱۰۰ جلسه‌ی Electron را کامل کردید.**
