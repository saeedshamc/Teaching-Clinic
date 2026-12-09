# جلسه ۵۸ — Sidecar با Python

## اهداف یادگیری
- الگوی Sidecar چیست
- اجرای Python از Electron با `child_process`
- ارتباط JSON-lines (NDJSON) بین Node و Python
- بسته‌بندی Python با PyInstaller
- مدیریت خطا و timeout
- جایگزین‌های sidecar (PyOxidizer، cx_Freeze)

## پیش‌نیازها
- جلسه ۵۴: child_process
- آشنایی مقدماتی با Python

## مدت زمان پیشنهادی
۶۰ دقیقه

## Sidecar چیست؟

برنامه‌ای جداگانه که Electron آن را به‌صورت child process اجرا می‌کند تا از زبان/کتابخانه‌های دیگر (Python، Go، Rust) استفاده کند. برای کارهایی که در Node سخت یا غیرممکن‌اند (data science، ML، کتابخانه‌های پایتون).

## پروتکل ارتباطی

ساده‌ترین و قابل‌اعتمادترین راه: **JSON Lines (NDJSON)** — هر پیام یک خط JSON.

```
Electron → stdin → Python
Electron ← stdout ← Python
Electron ← stderr ← Python (لاگ/خطا)
```

## کد جلسه
`src/` — اپ Electron که یک اسکریپت Python را به‌عنوان sidecar اجرا می‌کند.
اسکریپت `src/sidecar/processor.py` یک پردازش‌گر داده است که:
- روی stdin خط‌های JSON می‌خواند
- هر خط را پردازش می‌کند (آمار، فیلتر، تبدیل)
- نتیجه را به‌صورت JSON روی stdout برمی‌گرداند

```bash
cd src
# نصب python (Python 3.10+)
python --version
# اجرای اپ — sidecar خودکار با python3/python اجرا می‌شود
npm install
npm start
```

> اگر Python نصب نیست، اپ با پیام خطای واضح fail می‌شود (نه crash). روی Windows ممکن است نام اجرایی `python` یا `py` باشد — در کد هر دو بررسی می‌شود.

## نکات امنیتی
- هرگز ورودی renderer را بدون اعتبارسنجی به sidecar نفرستید.
- sidecar را با آرگومان‌های ثابت اجرا کنید، نه ورودی کاربر به‌عنوان command-line.
- `shell: false` همیشه.
- برای sidecar توزیع‌شده، باینری را با PyInstaller بسازید تا نیازی به نصب Python روی سیستم کاربر نباشد.

## خطاهای رایج
- `python` پیدا نشد → مسیر را در `Popen` مشخص کنید یا باینری بسته‌بندی‌شده بدهید.
- stdout با لاگ‌های اضافی Python آلوده می‌شود → در sidecar فقط JSON چاپ کنید؛ لاگ به stderr.
- buffering → در Python از `python -u` استفاده کنید یا `flush=True` بگذارید.
- Windows: newline `\r\n` → با `split(/\r?\n/)` هندل کنید.

## جمع‌بندی
- Sidecar = child process با زبان دیگر
- NDJSON برای ارتباط ساده و قابل‌اعتماد
- PyInstaller برای distribution
- جلسه بعد: Sidecar با Go و SerialPort
