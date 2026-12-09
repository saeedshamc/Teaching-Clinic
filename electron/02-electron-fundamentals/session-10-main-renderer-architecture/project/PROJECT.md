# پروژه جلسه ۱۰ — System Monitor App

## صورت مسئله
یک اپ Electron بسازید که:

- `BrowserWindow` با ابعاد مناسب بسازد
- `contextIsolation: true` و `nodeIntegration: false` داشته باشد
- از preload برای expose کردن `getSystemInfo` استفاده کند
- در renderer، CPU، RAM، uptime و hostname را نمایش دهد
- از IPC برای دریافت داده استفاده کند

## معیارهای ارزیابی
- [ ] BrowserWindow با webPreferences درست
- [ ] preload + contextBridge
- [ ] IPC invoke/handle
- [ ] نمایش system info
- [ ] بدون nodeIntegration
