# جلسه ۱۷ — مرور مبانی Electron + Capstone

## اهداف یادگیری
- مرور همهٔ مباحث جلسات ۱۰–۱۶
- ساخت یک اپ Electron کامل و امن از صفر
- الگوهای production-ready: window management، IPC-safe، lifecycle

## پیش‌نیازها
- جلسات ۱۰ تا ۱۶

## مدت زمان پیشنهادی
۷۵ دقیقه

## نقشهٔ راه مرور

| مبحث | جلسه | نکتهٔ کلیدی |
|---|---|---|
| معماری | ۱۰ | Main = Node، Renderer = Chromium |
| BrowserWindow | ۱۱ | webPreferences و options |
| Lifecycle | ۱۲ | ready، activate، window-all-closed |
| ساختار پروژه | ۱۳ | src/{main,preload,renderer} |
| Process Model | ۱۴ | ۴ پروسه + utilityProcess |
| webContents | ۱۵ | navigation events + will-navigate |
| Session/Partition | ۱۶ | session = پروفایل مستقل |

## Capstone — Secure Notes App

اپلیکیشن یادداشت با این ویژگی‌ها:
- پنجرهٔ اصلی با contextIsolation و بدون nodeIntegration
- IPC امن برای ذخیره/خواندن یادداشت‌ها در فایل JSON
- چند پنجره (هر پنجره partition جدا)
- مدیریت lifecycle کامل
- crash recovery

## کد جلسه
`src/` — اپ کامل Capstone (همان project/solution)

```bash
cd src && npm install && npm start
```

## جمع‌بندی
- همهٔ مفاهیم فاز ۲ را در یک اپ ترکیب کنید
- جلسه بعد: شروع فاز IPC — preload و contextBridge
