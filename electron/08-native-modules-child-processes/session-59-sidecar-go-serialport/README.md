# جلسه ۵۹ — Sidecar با Go و دسترسی به سخت‌افزار (SerialPort)

## اهداف یادگیری
- چرا Go برای sidecar مناسب است (باینری static، بدون runtime)
- ساختار یک sidecar Go با NDJSON روی stdio
- ارتباط Electron ↔ Go
- دسترسی به پورت سریال با `serialport` (Node) و مقایسه با Go
- بسته‌بندی sidecar در electron-builder

## پیش‌نیازها
- جلسه ۵۸: الگوی Sidecar
- آشنایی مقدماتی با Go (اختیاری — کد کامل توضیح داده شده)

## مدت زمان پیشنهادی
۶۰ دقیقه

## چرا Go؟

- خروجی یک **باینری static** — بدون نیاز به نصب runtime روی سیستم کاربر
- مدیریت هم‌زمانی عالی (goroutine) برای I/O سنگین
- cross-compile آسان: `GOOS=windows GOARCH=amd64 go build`
- حجم معقول (~۱۰-۱۵ مگابایت برای برنامهٔ ساده)

## معماری

```
Electron main ──spawn──> go-sidecar.exe
     │                        │
     └── NDJSON روی stdio ────┘
```

همان پروتکل جلسهٔ ۵۸: هر خط یک JSON. درخواست‌ها `{"id":N,"op":"...",...}` و پاسخ‌ها `{"id":N,"ok":true,...}`.

## کد جلسه
`src/` شامل:
- `sidecar-go/main.go` — sidecar Go که عملیات `echo`، `stats` و `serial-list` را پشتیبانی می‌کند
- `main.js` — بازنویسی `sidecar-manager` برای پروتکل id-based (پشتیبانی درخواست‌های هم‌زمان)
- `serial.js` — مثال دسترسی به Serial port با پکیج `serialport` (در صورت وجود سخت‌افزار)

```bash
cd src
# Go را نصب کنید: https://go.dev/dl
cd sidecar-go && go build -o sidecar-demo . && cd ..
npm install
npm start
```

## ساخت sidecar برای توزیع

```bash
# ویندوز
cd sidecar-go && GOOS=windows GOARCH=amd64 go build -o sidecar-demo.exe .
# لینوکس
GOOS=linux GOARCH=amd64 go build -o sidecar-demo .
# مک
GOOS=darwin GOARCH=arm64 go build -o sidecar-demo .
```

در `package.json`:
```json
"build": {
  "extraResources": [{ "from": "sidecar-go/sidecar-demo.exe", "to": "sidecar-demo.exe" }]
}
```

و در کد:
```js
const sidecarPath = app.isPackaged
  ? path.join(process.resourcesPath, "sidecar-demo.exe")
  : path.join(__dirname, "sidecar-go", "sidecar-demo.exe");
```

## SerialPort

برای دسترسی به پورت سریال دو راه دارید:
1. **پکیج `serialport`** در Node — نیازمند build tools، اما مستقیم در main کار می‌کند.
2. **sidecar Go** با کتابخانه‌ای مثل `go.bug.st/serial` — بدون وابستگی build، قابل cross-compile.

در این جلسه هر دو را می‌بینید. sidecar یک دستور `serial-list` دارد که پورت‌های موجود را لیست می‌کند (در Go بدون درایور اضافی؛ خواندن/نوشتن واقعی نیازمند libudev در لینوکس است).

## نکات امنیتی
- پورت سریال ورودی کاربر است → داده‌های read شده را validate کنید.
- هرگز sidecar را با آرگومان‌های پویا از renderer نسازید.
- برای tty/USB deviceها، `udev` rules در لینوکس لازم است.

## خطاهای رایج
- `go: command not found` → PATH را چک کنید
- باینری برای پلتفرم اشتباه build شده → `GOOS/GOARCH` را چک کنید
- `serialport` روی Electron بدون rebuild → `electron-rebuild -f -w serialport`
- stdout sidecar با لاگ‌های fmt.Println آلوده می‌شود → فقط encoder JSON بنویسید

## جمع‌بندی
- Go = باینری static بدون runtime
- همان پروتکل NDJSON + id برای correlation
- `extraResources` برای بسته‌بندی sidecar
- جلسه بعد: مرور Native Modules + SerialPort عمیق
