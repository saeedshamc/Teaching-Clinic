# جلسه ۶۰ — مرور Native Modules و Child Processes + Capstone

## اهداف یادگیری
- مرور همهٔ راه‌های اجرای کد سنگین در Electron
- تصمیم‌گیری: کجا از چه روشی استفاده کنیم
- Capstone: اپ «System Monitor» که از همهٔ تکنیک‌ها استفاده می‌کند

## پیش‌نیازها
- جلسات ۵۴–۵۹

## مدت زمان پیشنهادی
۷۵ دقیقه

## نقشهٔ تصمیم‌گیری

| نیاز | روش | چرا |
|---|---|---|
| اسکریپت کوتاه shell/python | `child_process` | ساده، بدون build |
| محاسبات سنگین JS | Worker Threads | بدون IPC overhead، shared memory |
| نیاز به Node API + ایزولاسیون | `utilityProcess` | پروسهٔ جدا با message port |
| Performance critical، بدون JS | Native Addon (N-API) | سریع‌ترین، ولی build پیچیده |
| زبان دیگر (Python/Go/Rust) | Sidecar | بدون build، cross-platform |
| دسترسی سخت‌افزار | SerialPort یا sidecar | native binding یا syscall |

## Capstone — System Monitor

یک اپ Electron که:
1. **Worker Thread**: محاسبهٔ checksum روی فایل‌های بزرگ (بدون بلاک کردن UI)
2. **child_process**: اجرای `systeminformation` یا دستور سیستمی برای CPU/RAM
3. **utilityProcess**: پردازش لاگ در پروسهٔ جدا
4. UI به‌روز‌رسانی زنده با chart ساده

`src/` — پروژهٔ کامل با هر سه روش و یک dashboard.

## معماری

```
┌─────────────┐
│   Renderer  │  charts + controls
└──────┬──────┘
       │ IPC
┌──────▼──────┐
│     Main    │  window mgmt, IPC routing
└──┬───┬───┬──┘
   │   │   │
 worker child utility
   │   │   │
(hash) (sysinfo) (log proc)
```

## کد جلسه
`src/` — اپ کامل System Monitor با هر سه تکنیک.

```bash
cd src && npm install && npm start
```

## نکات امنیتی
- هر utility/worker را با `nodeIntegration: false` یا بدون preload اجرا کنید.
- ورودی‌های IPC را validate کنید — مخصوصاً مسیر فایل برای worker.
- sidecarها را با آرگومان ثابت اجرا کنید.
- utilityProcess از `sandbox: true` پشتیبانی می‌کند — حتماً فعال کنید.

## جمع‌بندی فاز ۶ (بخش اول)
این آخرین جلسهٔ `08-native-modules-child-processes` بود. فاز ۶ ادامه دارد با `09-security` (جلسات ۶۱–۶۷).
