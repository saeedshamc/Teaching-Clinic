# جلسه ۱ — Electron چیست و نصب Node.js

## اهداف یادگیری
- فهمیدن Electron چیست و از چه اجزایی ساخته شده
- تفاوت Main Process و Renderer Process
- نصب Node.js روی Windows، macOS و Linux
- استفاده از nvm برای مدیریت نسخه‌ها
- تست نصب با `node -v` و `npm -v`

## پیش‌نیازها
- هیچ پیش‌نیازی لازم نیست — این جلسه برای شروع از صفر است.

## مدت زمان پیشنهادی
۶۰–۹۰ دقیقه

## Electron چیست؟

Electron یک فریم‌ورک برای ساخت اپلیکیشن دسکتاپ است که توسط GitHub (حالا توسط OpenJS) توسعه داده می‌شود. اپ‌هایی مثل VS Code، Slack، Discord، Figma و Notion Desktop با Electron ساخته شده‌اند.

### Electron از دو غول فناوری ساخته شده:

```
┌─────────────────────────────────────────┐
│              اپلیکیشن شما               │
├──────────────────┬──────────────────────┤
│   Main Process   │   Renderer Process   │
│   (Node.js)      │   (Chromium)         │
│                  │                      │
│  - دسترسی به     │  - نمایش UI         │
│    فایل‌سیستم    │  - HTML/CSS/JS       │
│  - ساخت پنجره   │  - DevTools          │
│  - Native APIs   │                      │
└──────────────────┴──────────────────────┘
```

- **Chromium**: موتور رندر مرورگر — همان چیزی که صفحه را نمایش می‌دهد
- **Node.js**: محیط اجرای جاوااسکریپت سمت سرور — دسترسی به سیستم‌عامل

### چرا Electron؟

| مزیت | توضیح |
|---|---|
| یک کدبیس | با HTML/CSS/JS هم برای ویندوز، مک و لینوکس بسازید |
| وب‌تکنولوژی | اگر JS/HTML/CSS بلدید، می‌توانید اپ دسکتاپ بسازید |
| دسترسی کامل | برخلاف مرورگر، به فایل‌سیستم، سخت‌افزار و OS دسترسی دارید |
| اکوسیستم npm | هزاران پکیج آماده |

## نصب Node.js

### روش ۱: نصب‌کننده رسمی (ساده‌ترین)

به https://nodejs.org بروید و نسخه **LTS** (Long Term Support) را دانلود کنید. نسخه LTS پایدارترین است.

- **Windows**: فایل `.msi` را اجرا کنید و Next بزنید
- **macOS**: فایل `.pkg` را اجرا کنید
- **Linux**: به توزیع‌تان بستگی دارد (پایین‌تر توضیح داده شده)

### روش ۲: nvm (مدیریت نسخه — توصیه‌شده برای حرفه‌ای‌ها)

nvm به شما اجازه می‌دهد چند نسخه Node.js را همزمان نصب و بین آن‌ها جابه‌جا شوید.

**Windows**: از [nvm-windows](https://github.com/coreybutler/nvm-windows/releases) نصب کنید، سپس در PowerShell:

```powershell
nvm install lts
nvm use lts
```

**macOS/Linux**:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# ترمینال را ببندید و دوباره باز کنید
nvm install --lts
nvm use --lts
```

### Linux (بدون nvm)

```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Fedora
sudo dnf install nodejs npm
```

## تست نصب

```bash
node -v    # باید چیزی مثل v20.x.x یا v22.x.x چاپ کند
npm -v     # باید چیزی مثل 10.x.x چاپ کند
```

اگر خطای `command not found` گرفتید:
- **ویندوز**: ترمینال را ببندید و دوباره باز کنید (PATH نیاز به رفرش دارد)
- **مک/Linux**: `source ~/.bashrc` یا `source ~/.zshrc` را اجرا کنید

## چه نسخه‌ای نصب کنیم؟

| نسخه | توصیه |
|---|---|
| Node 20 LTS | ✅ حداقل نسخه توصیه‌شده برای Electron جدید |
| Node 22 LTS | ✅ بهترین انتخاب — آخرین LTS |
| Node 24+ | ✅ نسخه فعلی — اگر پروژه شما نیاز دارد |

> نکته: Electron نسخه Node داخلی خودش را دارد. نسخه Node سیستم شما فقط برای ابزارهای build (npm scripts) استفاده می‌شود.

## کد جلسه

در `src/` یک اسکریپت ساده Node.js داریم که اطلاعات محیط را چاپ می‌کند و یک اپ Electron مینیمال:

```bash
node src/hello.js        # اجرای اسکریپت Node
cd src && npm start      # اجرای اپ Electron (بعد از npm install)
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `'node' is not recognized` | PATH تنظیم نشده | ترمینال را ری‌استارت کنید یا سیستم را ریبوت کنید |
| `npm ERR! network` | مشکل اینترنت/فایروال | proxy را تنظیم کنید یا آنتی‌ویروس را موقتاً خاموش کنید |
| `EACCES permission denied` | روی لینوکس/مک | از sudo استفاده نکنید؛ nvm نصب کنید |
| نسخه قدیمی Node | پروژه نیاز به نسخه جدیدتر دارد | `nvm install lts && nvm use lts` |

## جمع‌بندی

- Electron = Chromium + Node.js برای ساخت اپ دسکتاپ
- Node.js LTS را از nodejs.org یا با nvm نصب کنید
- `node -v` و `npm -v` را تست کنید
- جلسه بعد: VS Code و ساخت اولین پروژه با Electron Forge
