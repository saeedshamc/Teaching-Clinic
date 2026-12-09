# پاسخ‌ها

## آسان
1. `"midi"` را به `ALLOWED_PERMISSIONS` اضافه کنید.
2. `<meta http-equiv="Content-Security-Policy" content="...; upgrade-insecure-requests">`

## متوسط
3. `report-uri /csp-report` اضافه کنید و یک `ipcMain.on("csp-report", ...)` یا local server endpoint بسازید.
4. `content="camera=(), microphone=(), geolocation=(), payment=(), usb=(), midi=(), clipboard-write=(self)"`

## سخت
5. یک object با flagهای `{needsCamera, needsNotifications, ...}` → تولید directive string.
6. `worker-src 'self' blob:` را به CSP اضافه کنید و worker را در فایل جدا بنویسید.
