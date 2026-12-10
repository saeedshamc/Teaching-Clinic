# پروژه — IPC Migration

یک اپ با IPC قدیمی دارید. آن را migrate کنید:
- `send`/`sendSync` → `invoke`
- `ipcMain.on` → `ipcMain.handle`
- `nodeIntegration: true` → `false` + preload
- `contextIsolation: true` + `sandbox: true`

## معیارهای ارزیابی
- [ ] sendSync حذف شده
- [ ] invoke/handle برای همه
- [ ] nodeIntegration: false
- [ ] contextIsolation: true
- [ ] sandbox: true
