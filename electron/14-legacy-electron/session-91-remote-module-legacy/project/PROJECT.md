# پروژه — Migration از remote به IPC

یک اپ قدیمی با remote module دارید. آن را migrate کنید:
- همهٔ remote calls را پیدا کنید
- هر کدام را به IPC + contextBridge تبدیل کنید
- `nodeIntegration` و `contextIsolation` را امن کنید
- تست کنید که همه چیز کار می‌کند

## معیارهای ارزیابی
- [ ] remote کاملاً حذف شده
- [ ] IPC handlers برای همهٔ نیازها
- [ ] contextIsolation: true
- [ ] nodeIntegration: false
- [ ] sandbox: true
