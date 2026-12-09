# جلسه ۶۶ — امنیت زنجیره‌ی تأمین (Supply Chain Security)

## اهداف یادگیری
- حملات supply chain چیست و چرا Electron هدف خوبی است
- `npm audit` و ابزارهای اسکن
- pin کردن dependencyها و lockfile
- بررسی native modules و prebuilds
- SBOM (Software Bill of Materials)
-Dependabot/Renovate برای آپدیت‌های امنیتی

## پیش‌نیازها
- جلسه ۷: npm و package.json
- جلسه ۶۵: IPC validation

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا Electron هدف supply chain است؟

اپ Electron شما شامل صدها dependency است (Chromium, Node, npm packages). یک package مخرب می‌تواند:
- در postinstall script کد اجرا کند
- به داده‌های کاربر دسترسی پیدا کند
- در build step binary را دستکاری کند

## لایه‌های دفاع

### ۱. Lockfile

`package-lock.json` را همیشه commit کنید. بدون lockfile، `npm install` ممکن است نسخه‌های متفاوت بگیرد.

```bash
npm ci  # نصب دقیقاً همان نسخه‌های lockfile — برای CI
```

### ۲. npm audit

```bash
npm audit                    # گزارش آسیب‌پذیری‌ها
npm audit fix                # رفع خودکار (در صورت امکان)
npm audit --audit-level=high # فقط high/critical
```

در CI:
```yaml
- run: npm audit --audit-level=high
```

### ۳. Pin کردن نسخه‌ها

```json
{
  "dependencies": {
    "electron-store": "8.1.0",      // exact — بدون ^ یا ~
    "better-sqlite3": "11.3.0"
  }
}
```

یا با `package-lock.json` که خودش pin می‌کند.

### ۴. بررسی native modules

Native addons (better-sqlite3, serialport) نیازمند build هستند و risk بالاتری دارند:
- فقط از maintainerهای trusted استفاده کنید
- prebuild-install را بررسی کنید (آیا binary را دانلود می‌کند؟)
- `npm rebuild` را در CI کنترل کنید

### ۵. SBOM

```bash
npm install -g @cyclonedx/cyclonedx-npm
cyclonedx-npm --output-file sbom.json
```

SBOM لیست کامل همهٔ dependencies است که می‌توانید با ابزارهای اسکن آسیب‌پذیری چک کنید.

### ۶. Dependabot / Renovate

```yaml
# .github/dependabot.yml
dependabot_version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 5
```

## ابزارهای اسکن

| ابزار | کاربرد |
|---|---|
| `npm audit` | آسیب‌پذیری‌های شناخته‌شده npm |
| Snyk | عمیق‌تر، شامل license و code scanning |
| Socket.dev | رفتاری (behavioral) — تشخیص packageهای مشکوک |
| `npm ls` | دیدن dependency tree |

## کد جلسه
`src/` — اسکریپت‌های امنیتی:
- `audit.js` — اجرای npm audit و گزارش
- `sbom.js` — تولید SBOM ساده
- `check-deps.js` — بررسی native modules و flag کردن-risky ones
- `package.json` با exact versions

## نکات امنیتی
- `postinstall` scripts را بررسی کنید — `npm install --ignore-scripts` در CI
- `npx` را با احتیاط استفاده کنید — packageهای npx ممکن است malicious باشند
- از `pnpm` یا `yarn` با strict mode استفاده کنید
- GitHub Actions را pin کنید به SHA نه tag

## خطاهای رایج
- `npm install` بدون lockfile در production → نسخه‌های متفاوت
- `npm audit` نادیده گرفتن → آسیب‌پذیری‌های شناخته‌شده
- `postinstall` scripts بدون بررسی → کد مخرب اجرا می‌شود
- `latest` tag در dependencies → غیرقابل‌پیش‌بینی

## جمع‌بندی
- Lockfile + npm ci
- npm audit در CI
- Exact versions برای critical deps
- SBOM برای visibility
- Dependabot برای آپدیت‌های خودکار
- جلسه بعد: امنیت جامع (capstone)
