# جلسه ۷ — npm و package.json عمیق

## اهداف یادگیری
- ساختار package.json
- `npm install` در برابر `npm install -D`
- semantic versioning (semver)
- `package-lock.json`
- scripts و lifecycle hooks
- `npx` برای اجرای یک‌باره
- workspaceها (monorepo)
- npm ci برای CI/CD

## پیش‌نیازها
- جلسه ۶: Async/Await

## مدت زمان پیشنهادی
۶۰ دقیقه

## ساختار package.json

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "description": "My Electron app",
  "main": "main.js",
  "type": "module",
  "scripts": {
    "start": "electron .",
    "dev": "electron-forge start",
    "build": "electron-builder",
    "test": "vitest"
  },
  "dependencies": {
    "electron-store": "^8.1.0"
  },
  "devDependencies": {
    "electron": "^33.4.0",
    "typescript": "^5.7.0"
  },
  "engines": {
    "node": ">=20"
  }
}
```

| فیلد | کاربرد |
|---|---|
| `name` | نام پکیج — lowercase، بدون فاصله |
| `version` | semantic versioning |
| `main` | entry point (برای Electron: فایل main) |
| `type` | `"module"` برای ESM یا `"commonjs"` برای CJS |
| `scripts` | دستورهای قابل اجرا با `npm run` |
| `dependencies` | پکیج‌هایی که در production لازم‌اند |
| `devDependencies` | پکیج‌هایی که فقط برای development لازم‌اند |

## npm install

```bash
npm install              # نصب همه dependencies
npm install <pkg>        # نصب dependency جدید
npm install -D <pkg>     # نصب devDependency
npm install --save-exact <pkg>  # نسخه دقیق بدون ^

npm uninstall <pkg>      # حذف پکیج
npm list                 # لیست پکیج‌های نصب‌شده
npm outdated             # پکیج‌های قدیمی
npm update               # آپدیت همه
```

## Semantic Versioning (semver)

```
MAJOR.MINOR.PATCH
1.2.3
│ │ └── PATCH: رفع باگ (1.2.3 → 1.2.4)
│ └──── MINOR: قابلیت جدید backward-compatible (1.2.3 → 1.3.0)
└────── MAJOR: تغییر incompatible (1.2.3 → 2.0.0)
```

### Rangeها در package.json

```json
{
  "dependencies": {
    "exact": "1.2.3",           // دقیقاً 1.2.3
    "caret": "^1.2.3",          // >=1.2.3 <2.0.0
    "tilde": "~1.2.3",          // >=1.2.3 <1.3.0
    "range": ">=1.2.0 <2.0.0", // محدوده
    "latest": "*"               // هر نسخه — ❌ توصیه نمی‌شود
  }
}
```

> برای Electron همیشه نسخه دقیق (`"electron": "33.4.0"`) یا `^` با احتیاط استفاده کنید. نسخه‌های مختلف Electron می‌توانند رفتار متفاوت داشته باشند.

## package-lock.json

این فایل توسط npm به‌صورت خودکار ساخته می‌شود و **دقیقاً** نسخه‌هایی که نصب شده‌اند را ثبت می‌کند. آن را **حتماً commit کنید** — تا همه devها و CI دقیقاً همان نسخه‌ها را نصب کنند.

```bash
npm ci    # نصب دقیق از lock file — برای CI/CD
```

## scripts و Lifecycle

```json
{
  "scripts": {
    "start": "electron .",
    "dev": "electron-forge start",
    "build": "electron-builder --publish never",
    "test": "vitest run",
    "lint": "eslint src/",
    "prebuild": "npm run lint && npm run test",
    "postinstall": "electron-builder install-app-deps"
  }
}
```

| Lifecycle | اجرا می‌شود |
|---|---|
| `pre<script>` | قبل از script |
| `post<script>` | بعد از script |
| `preinstall` | قبل از npm install |
| `postinstall` | بعد از npm install |
| `prepublish` | قبل از publish |

## npx — اجرای یک‌باره

```bash
npx electron --version        # بدون نصب global
npx create-vite my-app        # اجرای یک‌باره
npx cowsay "Hello"            # بدون نصب دائمی
```

## Workspaces (Monorepo)

```json
{
  "workspaces": ["packages/*"]
}
```

```bash
npm install --workspace=packages/app
npm run build --workspaces
```

## کد جلسه

`src/package.json` — نمونه package.json کامل
`src/scripts/` — نمونه scriptها

```bash
cd src
npm install
npm run demo
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `npm ERR! peer dep` | تداخل نسخه | `npm install --legacy-peer-deps` یا نسخه درست |
| `package-lock.json` conflict | merge conflict | `npm install` دوباره اجرا کنید |
| `node_modules` خراب | نصب ناقص | `rm -rf node_modules && npm install` |

## جمع‌بندی

- `dependencies` برای runtime، `devDependencies` برای dev
- `package-lock.json` را commit کنید
- semver: `^` برای minor، `~` برای patch
- `npm ci` برای CI/CD
- `npx` برای اجرای یک‌باره
- جلسه بعد: Node.js fs، path، process
